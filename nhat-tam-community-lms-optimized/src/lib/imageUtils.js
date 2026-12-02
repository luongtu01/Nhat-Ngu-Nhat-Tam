import { loadLocalState, saveLocalState } from './storage';

export const IMAGE_LIMITS = {
  MAX_PER_POST: 2,
  MAX_PER_DAY: 20,
  MAX_PER_WEEK: 100
};

const SENSITIVE_FILENAME_REGEX =
  /(nsfw|porn|xxx|nude|naked|hentai|sex|erotic|boobs|jav|18\+|khoadan|khoathan|doitruy|sexy_nude)/i;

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

// Kiểm tra heuristic cục bộ tỷ lệ màu da tập trung vùng trung tâm (phòng tuyến offline)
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

        // Quy tắc YCbCr nhận diện tông da chuẩn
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

function readFileAsImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Không thể đọc tệp hình ảnh.'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Lỗi đọc tệp từ thiết bị.'));
    reader.readAsDataURL(file);
  });
}

export async function processAndModerateImage(file, { maxDim = 900, quality = 0.72, squareCrop = false } = {}) {
  if (!file || !file.type || !file.type.startsWith('image/')) {
    return { ok: false, blocked: false, error: 'Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP).' };
  }

  // 1. Kiểm tra tên file nhạy cảm ngay lập tức
  if (SENSITIVE_FILENAME_REGEX.test(file.name || '')) {
    return {
      ok: false,
      blocked: true,
      reason: 'Phát hiện tệp hình ảnh chứa nội dung nhạy cảm bị cấm trên hệ thống.'
    };
  }

  let img;
  try {
    img = await readFileAsImage(file);
  } catch (err) {
    return { ok: false, blocked: false, error: err.message };
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (squareCrop) {
    const side = Math.min(img.width, img.height);
    const sx = Math.floor((img.width - side) / 2);
    const sy = Math.floor((img.height - side) / 2);
    canvas.width = maxDim;
    canvas.height = maxDim;
    ctx.drawImage(img, sx, sy, side, side, 0, 0, maxDim, maxDim);
  } else {
    let w = img.width;
    let h = img.height;
    if (w > maxDim || h > maxDim) {
      const ratio = Math.min(maxDim / w, maxDim / h);
      w = Math.round(w * ratio);
      h = Math.round(h * ratio);
    }
    canvas.width = w;
    canvas.height = h;
    ctx.drawImage(img, 0, 0, w, h);
  }

  const dataUrl = canvas.toDataURL('image/jpeg', quality);
  const skinRatio = analyzeSkinRatioHeuristic(canvas);
  // Giải phóng bộ nhớ canvas ngay lập tức cho iOS Safari
  canvas.width = 0;
  canvas.height = 0;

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
    // Nếu chạy offline thì dùng lớp lọc cục bộ bên dưới
  }

  // 3. Phòng tuyến dự phòng cục bộ khi không gọi được AI (chỉ chặn trường hợp cực cao > 0.78 đối với ảnh bài đăng toàn thân)
  if (!squareCrop && skinRatio > 0.78) {
    return {
      ok: false,
      blocked: true,
      reason: 'Hình ảnh có dấu hiệu nhạy cảm / không phù hợp với môi trường học tập thiện nguyện.'
    };
  }

  return { ok: true, dataUrl };
}

// Ẩn Email và Số điện thoại trong văn bản khi user khác xem Profile (Requirement 6)
export function maskSensitiveContact(text) {
  if (!text) return '';
  return String(text)
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[Email đã ẩn]')
    .replace(/(?:\+?\d[\d\s\-().]{7,}\d)/g, '[SĐT đã ẩn]');
}
