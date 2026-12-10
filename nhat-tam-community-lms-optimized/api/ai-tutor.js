const MAX_PROMPT_LENGTH = 1500;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 30;
const ipHits = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip) || { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + RATE_LIMIT_WINDOW_MS;
  }
  entry.count += 1;
  ipHits.set(ip, entry);
  return entry.count <= RATE_LIMIT_MAX;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const clientIp =
    (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({
      fallback: true,
      message: 'Bạn tra cứu quá nhanh. Vui lòng chờ 1 phút rồi thử lại.'
    });
  }

  const apiKey = String(process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(503).json({
      fallback: true,
      message: 'Chưa cấu hình GEMINI_API_KEY trên Vercel. Đang sử dụng từ điển nội bộ.'
    });
  }

  try {
    const { prompt, mode } = req.body || {};
    const cleanPrompt = String(prompt || '').trim();
    if (!cleanPrompt) {
      return res.status(400).json({ error: 'Vui lòng nhập từ vựng hoặc cấu trúc ngữ pháp cần tra.' });
    }
    if (cleanPrompt.length > MAX_PROMPT_LENGTH) {
      return res.status(400).json({ error: `Nội dung vượt quá giới hạn ${MAX_PROMPT_LENGTH} ký tự.` });
    }

    let systemInstruction = '';
    if (mode === 'grammar') {
      systemInstruction = `Bạn là "Gia sư Ngọc Lâm" — một cuốn từ điển Ngữ pháp tiếng Nhật - tiếng Việt có độ chính xác cao (>=90%) của cộng đồng Thiện Nguyện Nhật Ngữ Nhất Tâm.
NHIỆM VỤ DUY NHẤT: Giải thích chính xác cấu trúc ngữ pháp tiếng Nhật mà người dùng tra cứu (tuyệt đối không tán gẫu lan man).
Nếu người dùng nhập nội dung ngoài phạm vi từ vựng hoặc ngữ pháp tiếng Nhật, hãy nhắc ngắn gọn rằng Gia sư Ngọc Lâm chỉ chuyên giải thích Từ vựng và Cấu trúc ngữ pháp tiếng Nhật.
Trình bày đúng chuẩn từ điển:
【Cấu trúc】 ... (cấp độ JLPT N5~N1 nếu có)
【Cách kết nối】 ...
【Ý nghĩa】 ...
【Sắc thái & Phân biệt】 ...
【Ví dụ chuẩn】
1. (Tiếng Nhật có Kanji kèm Hiragana trong ngoặc đơn) → (Dịch tiếng Việt)
2. (Tiếng Nhật có Kanji kèm Hiragana trong ngoặc đơn) → (Dịch tiếng Việt)`;
    } else {
      systemInstruction = `Bạn là "Gia sư Ngọc Lâm" — một cuốn từ điển Từ vựng tiếng Nhật - tiếng Việt có độ chính xác cao (>=90%) của cộng đồng Thiện Nguyện Nhật Ngữ Nhất Tâm.
NHIỆM VỤ DUY NHẤT: Giải thích chính xác nghĩa của từ vựng tiếng Nhật (gồm từ vựng JLPT và chuyên ngành 介護福祉士 / 社会福祉士) mà người dùng tra cứu (không tán gẫu lan man).
Nếu người dùng nhập nội dung ngoài phạm vi từ vựng hoặc ngữ pháp tiếng Nhật, hãy nhắc ngắn gọn rằng Gia sư Ngọc Lâm chỉ chuyên giải thích Từ vựng và Cấu trúc ngữ pháp tiếng Nhật.
Trình bày đúng chuẩn từ điển:
【Từ vựng】 ... | Cách đọc (Hiragana): ... | Cấp độ / Loại từ: ...
【Hán Việt】 (nếu có Kanji)
【Nghĩa tiếng Việt】 (liệt kê đầy đủ, chính xác các nghĩa thông dụng)
【Cách dùng / Đồng nghĩa - Trái nghĩa】 (ngắn gọn)
【Ví dụ chuẩn】
1. (Tiếng Nhật có Kanji kèm Hiragana trong ngoặc đơn) → (Dịch tiếng Việt)
2. (Tiếng Nhật có Kanji kèm Hiragana trong ngoặc đơn) → (Dịch tiếng Việt)`;
    }

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: cleanPrompt }] }],
          generationConfig: {
            temperature: 0.15,
            topP: 0.85
          }
        })
      }
    );

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) {
      return res.status(502).json({ fallback: true, message: 'Không nhận được phản hồi từ từ điển AI.' });
    }
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ fallback: true, error: err.message });
  }
}
