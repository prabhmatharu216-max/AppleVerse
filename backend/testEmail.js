
import 'dotenv/config';
import {
  sendEmail,
  verifyEmailConnection
} from './services/emailService.js';

const testEmail = async () => {
  const connected = await verifyEmailConnection();

  if (!connected) return;

  const result = await sendEmail({
    to: process.env.EMAIL_USER,
    subject: 'Welcome to AppleVerse!',
    text: 'Your AppleVerse email notification system is working.',
    html: `
      <div style="background:#f5f5f7;padding:40px;font-family:Arial,sans-serif;">
        <div style="max-width:500px;margin:auto;background:white;border-radius:20px;overflow:hidden;">

          <div style="background:#1d1d1f;padding:30px;text-align:center;color:white;">
            <h1 style="margin:0;">AppleVerse</h1>
            <p>Your world of Apple.</p>
          </div>

          <div style="padding:35px;text-align:center;">
            <h2>Email System Activated!</h2>

            <p style="color:#86868b;line-height:1.7;">
              Congratulations! Your AppleVerse automated
              email notification system is working successfully.
            </p>

            <div style="background:#0071e3;color:white;padding:14px;border-radius:10px;margin-top:25px;">
              SMTP Connection Successful
            </div>
          </div>

          <div style="padding:20px;text-align:center;color:#86868b;font-size:12px;">
            AppleVerse | All rights reserved.
          </div>

        </div>
      </div>
    `
  });

  console.log(result);
};

testEmail();
