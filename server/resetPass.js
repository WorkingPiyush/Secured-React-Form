const dotenv = require('dotenv').config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: 587,
    auth: {
        user: process.env.SMTP_HOST_ID,
        pass: process.env.SMTP_HOST_PASS,
    },
});

const resetPassword = async (to, otp) => {
    const info = await transporter.sendMail({
        from: `"Piyush" <${process.env.SMTP_HOST_ID}>`,
        to: to,
        subject: `Otp for Password Reset: ${otp}`,
        html: `<b>Otp for Password Reset: ${otp}</b>`,
    });
    console.log("Message sent:", info.messageId);
}

module.exports = resetPassword;