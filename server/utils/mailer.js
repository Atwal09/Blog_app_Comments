const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Verify transporter on startup
transporter.verify()
  .then(() => console.log('📧 Email service connected'))
  .catch((err) => console.error('📧 Email service error:', err.message));

/**
 * Generate a random 4-digit OTP
 */
const generateOTP = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

/**
 * Send OTP email
 * @param {string} to - recipient email
 * @param {string} otp - 4-digit OTP code
 * @param {string} purpose - 'registration' or 'password-reset'
 */
const sendOTPEmail = async (to, otp, purpose = 'registration') => {
  const isRegister = purpose === 'registration';
  
  const subject = isRegister
    ? '✦ AbhayBlog - Verify Your Email'
    : '✦ AbhayBlog - Password Reset Code';

  const heading = isRegister
    ? 'Verify Your Email Address'
    : 'Reset Your Password';

  const message = isRegister
    ? 'Thank you for registering on AbhayBlog! Use the OTP below to verify your email address.'
    : 'We received a request to reset your password. Use the OTP below to proceed.';

  const html = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 480px; margin: 0 auto; background: #0a0a0f; border-radius: 16px; overflow: hidden; border: 1px solid rgba(139,92,246,0.3);">
      <div style="background: linear-gradient(135deg, #8b5cf6, #06b6d4); padding: 32px 24px; text-align: center;">
        <h1 style="color: #fff; margin: 0; font-size: 24px; font-weight: 800;">✦ AbhayBlog</h1>
      </div>
      <div style="padding: 40px 32px; text-align: center;">
        <h2 style="color: #f0f0f5; margin: 0 0 12px; font-size: 20px;">${heading}</h2>
        <p style="color: #9ca3af; font-size: 14px; line-height: 1.6; margin: 0 0 32px;">${message}</p>
        <div style="background: rgba(139,92,246,0.1); border: 2px dashed rgba(139,92,246,0.4); border-radius: 12px; padding: 24px; margin: 0 0 32px;">
          <span style="font-size: 36px; font-weight: 800; letter-spacing: 12px; color: #a78bfa; font-family: monospace;">${otp}</span>
        </div>
        <p style="color: #6b7280; font-size: 13px; margin: 0;">This code expires in <strong style="color:#f59e0b;">10 minutes</strong></p>
        <p style="color: #6b7280; font-size: 13px; margin: 8px 0 0;">If you didn't request this, you can safely ignore this email.</p>
      </div>
      <div style="background: rgba(255,255,255,0.03); padding: 16px 32px; text-align: center; border-top: 1px solid rgba(255,255,255,0.06);">
        <p style="color: #4b5563; font-size: 12px; margin: 0;">© ${new Date().getFullYear()} AbhayBlog. All rights reserved.</p>
      </div>
    </div>
  `;

  const mailOptions = {
    from: `"AbhayBlog" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { generateOTP, sendOTPEmail };
