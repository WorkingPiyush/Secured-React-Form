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

const sendMail = async (to, username) => {
    const info = await transporter.sendMail({
        from: `"Piyush" <${process.env.SMTP_HOST_ID}>`,
        to: to,
        subject: `Welcome ${username} in Team`,
        text: "Welcome User aboard! 🚀 Jump in, explore, and let’s make things awesome.",
    });
    console.log("Message sent:", info.messageId);
}

module.exports = sendMail;