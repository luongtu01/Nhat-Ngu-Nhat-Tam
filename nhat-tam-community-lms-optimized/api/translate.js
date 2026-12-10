const MAX_TEXT_LENGTH = 3000;
const LANG_NAMES = {
  vi: 'Tiếng Việt',
  ja: 'Tiếng Nhật (日本語)',
  en: 'Tiếng Anh (English)',
  zh: 'Tiếng Trung giản thể (简体中文)'
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = String(process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(503).json({
      fallback: true,
      message: 'Chưa cấu hình GEMINI_API_KEY trên Vercel.'
    });
  }

  try {
    const { text, targetLang = 'vi' } = req.body || {};
    const cleanText = String(text || '').trim();
    if (!cleanText) {
      return res.status(400).json({ error: 'Văn bản cần dịch không được để trống.' });
    }
    if (cleanText.length > MAX_TEXT_LENGTH) {
      return res.status(400).json({ error: `Văn bản vượt quá ${MAX_TEXT_LENGTH} ký tự.` });
    }

    const targetName = LANG_NAMES[targetLang] || LANG_NAMES.vi;
    const systemInstruction = `Bạn là biên dịch viên chuyên nghiệp cho cộng đồng học tiếng Nhật, 社会福祉士 (Công tác xã hội) và 介護福祉士 (Chăm sóc phúc lợi). Hãy dịch chính xác, tự nhiên văn bản người dùng gửi sang ${targetName}. Giữ nguyên cấu trúc xuống dòng và thuật ngữ chuyên ngành quan trọng (có thể ghi chú thuật ngữ gốc trong ngoặc nếu cần). Chỉ trả về nội dung bản dịch, không thêm lời chào hay mở đầu thừa.`;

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
          contents: [{ role: 'user', parts: [{ text: cleanText }] }],
          generationConfig: { temperature: 0.2 }
        })
      }
    );

    const data = await response.json();
    const translatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!translatedText) {
      return res.status(502).json({ fallback: true, message: 'Không nhận được bản dịch từ Gemini.' });
    }

    return res.status(200).json({ translatedText, targetLang });
  } catch (err) {
    return res.status(500).json({ fallback: true, error: err.message });
  }
}
