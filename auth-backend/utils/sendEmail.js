import nodemailer from 'nodemailer';

/**
 * Sends an OTP email to the specified recipient.
 * @param {string} toEmail - Recipient email address
 * @param {string} otp - The 6-digit OTP to send
 */
const sendOtpEmail = async (toEmail, otp) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS, // Use a Gmail App Password (not your real password)
    },
  });

  const mailOptions = {
    from: `"Auth App" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: '🔐 Your OTP Code',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px;">
        <h2 style="color: #1d4ed8; margin-bottom: 8px;">Password Reset OTP</h2>
        <p style="color: #6b7280; font-size: 14px;">Use the code below to reset your password. It expires in <strong>15 minutes</strong>.</p>
        <div style="margin: 24px 0; text-align: center;">
          <span style="display: inline-block; font-size: 36px; font-weight: bold; letter-spacing: 12px; color: #111827; background: #f3f4f6; padding: 16px 24px; border-radius: 8px;">
            ${otp}
          </span>
        </div>
        <p style="color: #9ca3af; font-size: 12px;">If you did not request this, please ignore this email.</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

export default sendOtpEmail;
