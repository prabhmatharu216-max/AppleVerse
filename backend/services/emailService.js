
import 'dotenv/config';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT || 465),
  secure: Number(process.env.EMAIL_PORT || 465) === 465,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendEmail = async ({
  to,
  subject,
  html,
  text
}) => {
  try {
    const info = await transporter.sendMail({
      from: `"${process.env.EMAIL_FROM_NAME || 'AppleVerse'}" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
      text
    });

    console.log('[AppleVerse Email] Sent:', info.messageId);

    return {
      success: true,
      messageId: info.messageId
    };

  } catch (error) {
    console.error('[AppleVerse Email]', error.message);

    return {
      success: false,
      error: error.message
    };
  }
};

export const verifyEmailConnection = async () => {
  try {
    await transporter.verify();

    console.log('[AppleVerse Email] SMTP connected successfully');

    return true;

  } catch (error) {
    console.error('[AppleVerse Email]', error.message);

    return false;
  }
};
