import { loadLocalState, saveLocalState } from './storage';

export const IMAGE_LIMITS = {
  MAX_PER_POST: 2,
  MAX_PER_DAY: 20,
  MAX_PER_WEEK: 100
};

const SENSITIVE_FILENAME_REGEX =
  /(nsfw|porn|xxx|nude|naked|hentai|sex|erotic|boobs|jav|18\+|khoadan|khoathan|doitruy|sexy_nude)/i;

const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i;

const DAY_MS = 24 * 60 * 60 * 1000;
const WEEK_MS = 7 * DAY_MS;

function getQuotaKey(userId) {
  return `nt_img_quota_v12_${userId || 'guest'}`;
}

export function getImageQuotaStatus(userId) {
  const now = Date.now();
  const raw = loadLocalState(getQuotaKey(userId), []);
  const validLogs = (Array.isArray(raw) ? raw : []).filter(
    (ts) => typeof ts === 'number' && now - ts < WEEK_MS
  );
  const usedToday = validLogs.filter((ts) => now - ts < DAY_MS).length;
  const usedWeek = validLogs.length;

  const remainingToday = Math.max(0, IMAGE_LIMITS.MAX_PER_DAY - usedToday);
  const remainingWeek = Math.max(0, IMAGE_LIMITS.MAX_PER_WEEK - usedWeek);
  const remainingNow = Math.min(remainingToday, remainingWeek);

  return {
    usedToday,
    usedWeek,
    remainingToday,
    remainingWeek,
    remainingNow
  };
}

export function recordUploadedImages(userId, count) {
  if (!count || count <= 0) return;
  const now = Date.now();
  const raw = loadLocalState(getQuotaKey(userId), []);
  const validLogs = (Array.isArray(raw) ? raw : []).filter(
    (ts) => typeof ts === 'number' && now - ts < WEEK_MS
  );
  for (let i = 0; i < count; i += 1) {
    validLogs.push(now);
  }
  saveLocalState(getQuotaKey(userId), validLogs);
}

function analyzeSkinRatioHeuristic(canvas) {
  try {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return 0;
    const sampleSize = 64;
    const temp = document.createElement('canvas');
    temp.width = sampleSize;
    temp.height = sampleSize;
    const tCtx = temp.getContext('2d', { willReadFrequently: true });
    tCtx.drawImage(canvas, 0, 0, sampleSize, sampleSize);
    const { data } = tCtx.getImageData(0, 0, sampleSize, sampleSize);
    temp.width = 0;
    temp.height = 0;

    let skinPixels = 0;
    let centerSkin = 0;
    let totalCenter = 0;
    const total = sampleSize * sampleSize;

    for (let y = 0; y < sampleSize; y += 1) {
      for (let x = 0; x < sampleSize; x += 1) {
        const idx = (y * sampleSize + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];

        const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
        const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
        const isSkin =
          r > 95 &&
          g > 40 &&
          b > 20 &&
          r > g &&
          r > b &&
          Math.abs(r - g) > 15 &&
          cb >= 77 &&
          cb <= 127 &&
          cr >= 133 &&
          cr <= 173;

        if (isSkin) skinPixels += 1;
        if (x >= 12 && x <= 52 && y >= 12 && y <= 52) {
          totalCenter += 1;
          if (isSkin) centerSkin += 1;
        }
      }
    }

    const globalRatio = skinPixels / total;
    const centerRatio = totalCenter > 0 ? centerSkin / totalCenter : 0;
    return Math.max(globalRatio, centerRatio * 0.92);
  } catch {
    return 0;
  }
}

// Đọc ảnh tối ưu cho iOS Safari & Android Chrome: ưu tiên createImageBitmap / ObjectURL tránh tràn RAM với ảnh 12MP–48MP
async function decodeImageFile(file) {
  // Ưu tiên 1: createImageBitmap (nhanh, tự xử lý xoay EXIF trên cả iOS 15+ và Android Chrome)
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file);
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => {
          try { bitmap.close(); } catch {}
        }
      };
    } catch {
      // Fallback sang HTMLImageElement bên dưới
    }
  }

  // Ưu tiên 2: ObjectURL (không nhân đôi RAM sang chuỗi Base64)
  if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
    try {
      const objectUrl = URL.createObjectURL(file);
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('ObjectURL decode failed'));
        el.src = objectUrl;
      });
      return {
        source: img,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        cleanup: () => {
          try { URL.revokeObjectURL(objectUrl); } catch {}
        }
      };
    } catch {
      // Fallback sang FileReader
    }
  }

  // Ưu tiên 3: FileReader (tương thích thiết bị rất cũ)
  const img = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Không thể đọc tệp hình ảnh trên thiết bị này.'));
      el.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Lỗi đọc tệp từ thiết bị.'));
    reader.readAsDataURL(file);
  });
  return {
    source: img,
    width: img.naturalWidth || img.width,
    height: img.naturalHeight || img.height,
    cleanup: () => {}
  };
}

function isLikelyImageFile(file) {
  if (!file) return false;
  if (file.type && file.type.startsWith('image/')) return true;
  // Một số điện thoại Android / iOS trả về file.type === '' hoặc 'application/octet-stream' khi chọn từ thư viện
  if (!file.type || file.type === 'application/octet-stream') {
    return !file.name || IMAGE_EXT_REGEX.test(file.name);
  }
  return false;
}

export async function processAndModerateImage(
  file,
  { maxDim = 900, quality = 0.72, squareCrop = false, maxBytes = 0 } = {}
) {
  if (!isLikelyImageFile(file)) {
    return { ok: false, blocked: false, error: 'Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP).' };
  }

  if (SENSITIVE_FILENAME_REGEX.test(file.name || '')) {
    return {
      ok: false,
      blocked: true,
      reason: 'Phát hiện tệp hình ảnh chứa nội dung nhạy cảm bị cấm trên hệ thống.'
    };
  }

  let decoded;
  try {
    decoded = await decodeImageFile(file);
  } catch (err) {
    return {
      ok: false,
      blocked: false,
      error: err?.message || 'Không thể đọc ảnh này. Nếu là ảnh định dạng đặc biệt, hãy thử chọn ảnh JPG/PNG.'
    };
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    decoded.cleanup();
    return { ok: false, blocked: false, error: 'Trình duyệt không hỗ trợ xử lý ảnh.' };
  }

  let dataUrl = '';
  let skinRatio = 0;

  try {
    if (squareCrop) {
      const side = Math.min(decoded.width, decoded.height);
      const sx = Math.floor((decoded.width - side) / 2);
      const sy = Math.floor((decoded.height - side) / 2);
      canvas.width = maxDim;
      canvas.height = maxDim;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, maxDim, maxDim);
      ctx.drawImage(decoded.source, sx, sy, side, side, 0, 0, maxDim, maxDim);
    } else {
      let w = decoded.width;
      let h = decoded.height;
      if (w > maxDim || h > maxDim) {
        const ratio = Math.min(maxDim / w, maxDim / h);
        w = Math.max(1, Math.round(w * ratio));
        h = Math.max(1, Math.round(h * ratio));
      }
      canvas.width = w;
      canvas.height = h;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(decoded.source, 0, 0, w, h);
    }

    // Nén thích ứng đảm bảo ảnh Avatar luôn nhỏ gọn (<= 55KB) để lưu siêu nhanh và vĩnh viễn trên Firestore & iOS/Android
    let q = quality;
    dataUrl = canvas.toDataURL('image/jpeg', q);
    if (maxBytes > 0) {
      while (dataUrl.length > maxBytes && q > 0.36) {
        q = Number((q - 0.1).toFixed(2));
        dataUrl = canvas.toDataURL('image/jpeg', q);
      }
    }

    skinRatio = analyzeSkinRatioHeuristic(canvas);
  } finally {
    decoded.cleanup();
    // Giải phóng bộ nhớ canvas ngay lập tức cho iOS Safari
    canvas.width = 0;
    canvas.height = 0;
  }

  if (!dataUrl || !dataUrl.startsWith('data:image/')) {
    return { ok: false, blocked: false, error: 'Không thể nén hình ảnh trên thiết bị này.' };
  }

  // 2. Gọi AI Vision kiểm duyệt phía server (/api/moderate-image)
  try {
    const res = await fetch('/api/moderate-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageBase64: dataUrl, mimeType: 'image/jpeg' })
    });
    if (res.ok) {
      const verdict = await res.json();
      if (verdict && verdict.safe === false) {
        return {
          ok: false,
          blocked: true,
          reason: verdict.reason || 'Hệ thống tự động chặn hình ảnh nhạy cảm, khỏa thân hoặc đồi trụy.'
        };
      }
      if (verdict?.mode === 'ai_verified') {
        return { ok: true, dataUrl };
      }
    }
  } catch {
    // Chạy offline -> dùng lớp lọc cục bộ
  }

  if (!squareCrop && skinRatio > 0.78) {
    return {
      ok: false,
      blocked: true,
      reason: 'Hình ảnh có dấu hiệu nhạy cảm / không phù hợp với môi trường học tập thiện nguyện.'
    };
  }

  return { ok: true, dataUrl };
}

export function maskSensitiveContact(text) {
  if (!text) return '';
  return String(text)
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[Email đã ẩn]')
    .replace(/(?:\+?\d[\d\s\-().]{7,}\d)/g, '[SĐT đã ẩn]');
}
