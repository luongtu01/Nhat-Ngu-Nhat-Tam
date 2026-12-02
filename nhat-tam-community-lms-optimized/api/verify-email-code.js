import crypto from 'node:crypto';

function getSecret() {
  return process.env.OTP_SECRET || process.env.GEMINI_API_KEY || 'nhat-tam-lms-otp-secret-v7';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const code = String(req.body?.code || '').trim();
    const token = String(req.body?.token || '').trim();

    if (!email || !code || !token || !token.includes('.')) {
      return res.status(400).json({ verified: false, error: 'Thiếu thông tin xác thực.' });
    }

    const [payload, signature] = token.split('.');
    const expectedSig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
    const sigBuf = Buffer.from(signature);
    const expBuf = Buffer.from(expectedSig);

    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return res.status(400).json({ verified: false, error: 'Phiên xác thực không hợp lệ. Vui lòng gửi lại mã mới.' });
    }

    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (decoded.email !== email) {
      return res.status(400).json({ verified: false, error: 'Email không khớp với mã đã gửi.' });
    }
    if (Date.now() > decoded.expiresAt) {
      return res.status(400).json({ verified: false, error: 'Mã xác thực đã hết hạn. Vui lòng yêu cầu gửi lại mã.' });
    }

    const inputHash = crypto.createHash('sha256').update(`${email}:${code}:${getSecret()}`).digest('hex');
    if (inputHash !== decoded.codeHash) {
      return res.status(400).json({ verified: false, error: 'Mã xác thực chưa chính xác. Vui lòng kiểm tra lại.' });
    }

    return res.status(200).json({ verified: true, email });
  } catch {
    return res.status(400).json({ verified: false, error: 'Không thể xác thực mã lúc này.' });
  }
}
