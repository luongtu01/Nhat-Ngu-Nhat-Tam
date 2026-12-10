const MAX_BASE64_LENGTH = 700_000;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { imageBase64, mimeType = 'image/jpeg' } = req.body || {};
    if (!imageBase64 || typeof imageBase64 !== 'string') {
      return res.status(400).json({ safe: false, reason: 'Dữ liệu hình ảnh không hợp lệ.' });
    }
    if (imageBase64.length > MAX_BASE64_LENGTH) {
      return res.status(413).json({ safe: false, reason: 'Hình ảnh vượt quá dung lượng cho phép.' });
    }

    const apiKey = String(process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      return res.status(200).json({ safe: true, mode: 'local_fallback' });
    }

    const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, '');

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: 'Analyze this image strictly for an educational volunteer community platform. Is this image SAFE or UNSAFE? Mark UNSAFE if it contains ANY nudity, partial nudity, sexually explicit or suggestive content, pornography, erotic art, or graphic gore/violence. Reply strictly in JSON: {"safe": true} or {"safe": false, "category": "nudity|sexual|violence"}'
                },
                {
                  inlineData: {
                    mimeType,
                    data: cleanBase64
                  }
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0,
            responseMimeType: 'application/json'
          }
        })
      }
    );

    const data = await response.json();

    // Nếu bộ lọc an toàn tích hợp của Gemini chặn ngay lập tức
    const blockReason = data?.promptFeedback?.blockReason;
    const safetyRatings = data?.candidates?.[0]?.safetyRatings || [];
    const flaggedByPlatform =
      Boolean(blockReason) ||
      safetyRatings.some(
        (r) =>
          (r.category === 'HARM_CATEGORY_SEXUALLY_EXPLICIT' ||
            r.category === 'HARM_CATEGORY_DANGEROUS_CONTENT') &&
          ['MEDIUM', 'HIGH'].includes(r.probability)
      );

    if (flaggedByPlatform) {
      return res.status(200).json({
        safe: false,
        category: 'sensitive_content',
        reason: 'Hệ thống phát hiện hình ảnh nhạy cảm / không phù hợp với tiêu chuẩn cộng đồng học tập.'
      });
    }

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    try {
      const parsed = JSON.parse(text);
      if (parsed && parsed.safe === false) {
        return res.status(200).json({
          safe: false,
          category: parsed.category || 'sensitive_content',
          reason: 'Hình ảnh vi phạm quy định cộng đồng (nội dung nhạy cảm, khỏa thân hoặc đồi trụy).'
        });
      }
    } catch {
      if (/"safe"\s*:\s*false/i.test(text)) {
        return res.status(200).json({
          safe: false,
          category: 'sensitive_content',
          reason: 'Hình ảnh vi phạm quy định cộng đồng (nội dung nhạy cảm).'
        });
      }
    }

    return res.status(200).json({ safe: true, mode: 'ai_verified' });
  } catch {
    // Fallback an toàn để tránh khóa người dùng hợp lệ khi mất mạng tạm thời
    return res.status(200).json({ safe: true, mode: 'error_fallback' });
  }
}
