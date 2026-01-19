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

const PasswordUpdateMsg = async (to) => {
    const info = await transporter.sendMail({
        from: `"Piyush" <${process.env.SMTP_HOST_ID}>`,
        to: to,
        subject: `Password Updated for your Account`,
        html: `<h1>Your password has been updated successfully.</h1>
 <p>If you didn’t make this change, please reset your password immediately or contact support.</p>`,
    });
    console.log("Message sent:", info.messageId);
}

module.exports = PasswordUpdateMsg;