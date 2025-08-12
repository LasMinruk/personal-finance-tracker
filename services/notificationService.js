const nodemailer = require('nodemailer');
require('dotenv').config();

// 📌 Configure Email Transport
const transporter = nodemailer.createTransport({
    service: 'gmail', // Use Gmail (or another email provider)
    auth: {
        user: process.env.EMAIL_USER, // Your email
        pass: process.env.EMAIL_PASS  // Your email password or app password
    }
});

// 📌 Send Notification Email
const sendNotification = async (email, subject, message) => {
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject,
            text: message
        });
        console.log(`📩 Email sent to ${email}`);
    } catch (error) {
        console.error("❌ Email send error:", error);
    }
};

module.exports = { sendNotification };
