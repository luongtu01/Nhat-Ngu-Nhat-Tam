const MAX_PROMPT_LENGTH = 2000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 25;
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
      message: 'Bạn gửi yêu cầu quá nhanh. Vui lòng chờ 1 phút rồi thử lại.'
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      fallback: true,
      message: 'Chưa cấu hình GEMINI_API_KEY trên Vercel. Đang dùng chế độ trả lời mẫu cục bộ.'
    });
  }

  try {
    const { prompt, mode, userLevel } = req.body || {};
    const cleanPrompt = String(prompt || '').trim();
    if (!cleanPrompt) {
      return res.status(400).json({ error: 'Prompt không được để trống.' });
    }
    if (cleanPrompt.length > MAX_PROMPT_LENGTH) {
      return res.status(400).json({ error: `Nội dung vượt quá giới hạn ${MAX_PROMPT_LENGTH} ký tự.` });
    }

    let systemInstruction = `Bạn là Gia sư Ngọc Lâm của nhóm Thiện Nguyện Nhật Ngữ Nhất Tâm. Hỗ trợ học viên trình độ ${userLevel || 'N3'} ở chế độ "${mode || 'kaiwa'}". Trả lời rõ ràng, tận tâm, có Kanji kèm Hiragana trong ngoặc đơn và dịch nghĩa tiếng Việt dễ hiểu.`;

    if (mode === 'welfare_exam') {
      systemInstruction = `Bạn là Gia sư Ngọc Lâm — giảng viên hỗ trợ Ôn tập & Luyện thi JLPT, 介護福祉士 (Chăm sóc phúc lợi) và 社会福祉士 (Công tác xã hội) tại Nhật Bản của cộng đồng Nhật Ngữ Nhất Tâm. Hãy giải thích rõ ràng các thuật ngữ pháp luật, chế độ phúc lợi Nhật Bản (介護保険法, 障害者総合支援法, 社会福祉法, 成年後見制度, 地域包括ケアシステム, 刑事司法と福祉...) và ngữ pháp JLPT, phân tích từng đáp án đúng/sai kèm giải nghĩa tiếng Việt chính xác và Kanji có cách đọc Hiragana trong ngoặc đơn.`;
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: cleanPrompt }] }]
        })
      }
    );

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) {
      return res.status(502).json({ fallback: true, message: 'Không nhận được phản hồi từ Gemini.' });
    }
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ fallback: true, error: err.message });
  }
}
