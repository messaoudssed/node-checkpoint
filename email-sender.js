// email-sender.js
const nodemailer = require('nodemailer');

async function sendMail() {
  // Replace with your SMTP settings
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',      // or your provider’s SMTP host
    port: 587,                   // 465 for SSL, 587 for TLS
    secure: false,               // true for 465, false for 587
    auth: {
      user: 'your_email@gmail.com',
      pass: 'your_app_password'  // App password if using Gmail
    }
  });

  const info = await transporter.sendMail({
    from: '"Node Mailer 👋" <your_email@gmail.com>',
    to: 'your_email@gmail.com',
    subject: 'Hello from Node.js',
    text: 'This is a test email sent with Nodemailer.',
    html: '<p>This is a <b>test</b> email sent with Nodemailer.</p>'
  });

  console.log('Message sent:', info.messageId);
}

sendMail().catch(console.error);
