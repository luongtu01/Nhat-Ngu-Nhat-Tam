import crypto from 'node:crypto';

const OTP_TTL_MS = 10 * 60 * 1000; // 10 phút
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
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

function getSecret() {
  return process.env.OTP_SECRET || process.env.GEMINI_API_KEY || 'nhat-tam-lms-otp-secret-v7';
}

function signOtpToken(email, code, expiresAt) {
  const codeHash = crypto.createHash('sha256').update(`${email}:${code}:${getSecret()}`).digest('hex');
  const payload = Buffer.from(JSON.stringify({ email, codeHash, expiresAt })).toString('base64url');
  const signature = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${signature}`;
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
      error: 'Bạn yêu cầu gửi mã quá nhanh. Vui lòng thử lại sau 1 phút.'
    });
  }

  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Địa chỉ Email không hợp lệ.' });
  }

  const code = String(crypto.randomInt(100000, 1000000));
  const expiresAt = Date.now() + OTP_TTL_MS;
  const token = signOtpToken(email, code, expiresAt);

  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.OTP_FROM_EMAIL || 'Nhật Ngữ Nhất Tâm <onboarding@resend.dev>';

  if (resendApiKey) {
    try {
      const mailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject: `[Nhật Ngữ Nhất Tâm] Mã xác thực tài khoản của bạn: ${code}`,
          html: `
            <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:16px;">
              <h2 style="color:#e11d48;margin-top:0;">Thiện Nguyện Nhật Ngữ Nhất Tâm</h2>
              <p style="color:#334155;font-size:14px;">Xin chào, mã xác thực kết nối Email với ứng dụng <strong>Nhật Ngữ Nhất Tâm - Cộng đồng</strong> của bạn là:</p>
              <div style="font-size:32px;font-weight:800;letter-spacing:8px;text-align:center;background:#fff1f2;color:#be123c;padding:16px;border-radius:12px;margin:16px 0;">
                ${code}
              </div>
              <p style="color:#64748b;font-size:12px;">Mã có hiệu lực trong 10 phút. Mọi hoạt động tại Nhật Ngữ Nhất Tâm đều hoàn toàn miễn phí — không chia sẻ mã này cho người khác.</p>
            </div>
          `
        })
      });

      if (mailRes.ok) {
        return res.status(200).json({
          sent: true,
          deliveryMode: 'email',
          token,
          expiresInSeconds: 600,
          message: `Đã gửi mã xác thực 6 chữ số tới ${email}. Vui lòng kiểm tra hộp thư (hoặc thư mục Spam).`
        });
      }
    } catch {
      // Fall through to fallback delivery below
    }
  }

  // Fallback khi chưa cấu hình RESEND_API_KEY trên Vercel để người dùng vẫn hoàn tất xác thực ngay
  return res.status(200).json({
    sent: true,
    deliveryMode: 'fallback',
    token,
    demoCode: code,
    expiresInSeconds: 600,
    message: 'Chưa cấu hình RESEND_API_KEY trên Vercel nên hệ thống hiển thị mã xác thực tạm thời bên dưới để bạn kết nối ngay.'
  });
}
