const express = require('express');
const crypto = require('crypto');
const bcrypt = require('bcryptjs')
const cors = require('cors')
const mysql = require('mysql2');
const db = require('./db.js');
const session = require("express-session");
const cookieParser = require("cookie-parser");
const bodyParser = require('body-parser')
const app = express();
const dotenv = require('dotenv').config();
const sendMail = require('./WelcomeMsg.js');
const resetPassword = require('./resetPass.js');
const PasswordUpdateMsg = require('./PasswordUpdateMsg.js');
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded())
app.use(cookieParser());

app.use(session({
    secret: process.env.SESSION_SEC,
    saveUninitialized: true,
    resave: true,
    cookie: {
        maxAge: 1000 * 60 * 60
    }
}));

app.get("/", (req, res) => {
    res.send('The Backend Server is running at 3000 PORT');
})

app.post("/signup", async (req, res, next) => {
    const { firstName, lastName, email, password } = req.body

    const userCheckQuery = 'SELECT userId FROM userinfo WHERE email = ?';
    db.query(userCheckQuery, [email], async (err, result) => {
        if (err) {
            return res.status(409).json({ success: false, message: 'Database error', error: err.message })
        }
        if (result.length > 0) {
            return res.status(409).json({ success: false, message: 'User with this mail already exists. Please Login' })
        } else {
            try {
                const userId = crypto.randomBytes(4).toString('hex');
                const hashedPassword = await bcrypt.hash(password, 10);

                const addUserDb = 'INSERT INTO userInfo (userId, firstName, lastName,email,userPassword) VALUES (?,?,?,?,?)';
                const Uservalue = [userId, firstName, lastName, email, hashedPassword];
                db.query(addUserDb, Uservalue, (err, result) => {
                    if (err) {
                        return res.status(409).json({ success: false, message: 'Database error', error: err.message })
                    }
                    res.status(201).json({
                        success: true,
                        message: 'User created successfully',
                    });
                    sendMail(email, firstName) // will be active soon once final we final it.
                })
            } catch (error) {
                console.log(error.message);
                res.status(500).json({ success: false, message: 'Database error', error: err.message });

            }
        }
    })
})

app.post('/login', async (req, res, next) => {
    const { email, passwrd } = req.body
    if (!email || !passwrd) {
        res.status(404).json({ message: "Email and Password are required !!" });
    }
    const userCheckQuery = 'SELECT * FROM userinfo WHERE email = ?';
    db.query(userCheckQuery, [email], async (err, result) => {
        if (err) {
            return res.status(409).json({ success: false, message: 'Database error', error: err.message })
        }
        if (result.length === 0) {
            return res.status(404).json({ success: false, message: 'User Not Found' });
        }
        console.log(result)
        const user = result[0];
        try {
            const unhashPassword = await bcrypt.compare(passwrd, user.userPassword);
            if (!unhashPassword) {
                return res.status(401).json({ message: 'Invalid password' });
            }
            req.session.user = {
                id: user.userId,
                name: user.firstName,
                email: user.email
            }
            res.status(201).json({
                success: true,
                message: "Login successful",
            })
            // req.session.save();
        } catch (error) {
            console.log(error.message);
            res.status(500).json({ message: "Something went wrong" });
        }
    })
})

app.post('/forgot-password', async (req, res, next) => {
    const { email } = req.body;
    if (!email) {
        return res.status(404).json({ message: "Email is required !!" });
    }
    const userCheckQuery = 'SELECT * FROM userinfo WHERE email = ?';
    db.query(userCheckQuery, [email], async (err, result) => {
        if (err) {
            return res.status(409).json({ success: false, message: 'Database error', error: err.message })
        }
        if (result.length === 0) {
            return res.status(404).json({ success: false, message: 'Email not in Data Base' });
        }
        // console.log(result)
        try {
            const otp = Math.floor(1000 + Math.random() * 9999).toString();
            const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min
            const hashedOtp = crypto.createHash('sha256').update(otp).digest('hex');
            const otpWork = 'UPDATE userinfo SET reset_otp = ?,reset_otp_expires = ? WHERE email = ?';
            db.query(otpWork, [hashedOtp, expiresAt, email], (err, result) => {
                if (err) {
                    return res.status(409).json({ success: false, message: 'Database error', error: err.message })
                }
            })
            res.status(201).json({
                success: true,
                message: 'Otp sent successfully',
            });
            // console.log(otp)
            resetPassword(email, otp)
        } catch (error) {
            console.log(error.message);
            res.status(500).json({ message: "Something went wrong" });
        }
    })
})

app.post('/verifyOtp', async (req, res, next) => {
    const { verifyOtp, email } = req.body;

    if (!verifyOtp || !email) {
        return res.status(404).json({ message: "Otp is required !!" });
    }
    const hashedVerifiedOtp = crypto.createHash('sha256').update(verifyOtp).digest('hex');
    const otpCheckQuery = 'SELECT userId FROM userinfo WHERE email = ? AND reset_otp = ? AND reset_otp_expires > NOW()';
    db.query(otpCheckQuery, [email, hashedVerifiedOtp], async (err, result) => {
        if (err) {
            return res.status(409).json({ success: false, message: 'Database error', error: err.message })
        }
        if (result.length === 0) {
            return res.status(404).json({ success: false, message: 'Invalid Otp' });
        }
        res.status(201).json({
            success: true,
            message: 'Otp Verified',
        });
    })
})
app.patch('/passwordUpdate', async (req, res, next) => {
    const { email, updatepassword } = req.body;
    if (!email || !updatepassword) {
        return res.status(404).json({ message: "Password is required" });
    }
    const passwordUpdateQuery = 'SELECT userId FROM userinfo WHERE email = ?';
    db.query(passwordUpdateQuery, [email], async (err, result) => {
        if (err) {
            return res.status(409).json({ success: false, message: 'Database error', error: err.message })
        }
        else {
            try {
                const hashedPassword = await bcrypt.hash(updatepassword, 10);
                const addUserDb = 'UPDATE userInfo SET userPassword = ? WHERE email = ?';
                const value = [hashedPassword, email];
                db.query(addUserDb, value, (err, result) => {
                    if (err) {
                        return res.status(409).json({ success: false, message: 'Database error', error: err.message })
                    }
                    res.status(201).json({
                        success: true,
                        message: 'Password Updated successfully',
                    });
                    PasswordUpdateMsg(email)
                })
            } catch (error) {
                console.log(error.message);
                res.status(500).json({ success: false, message: 'Database error', error: err.message });

            }
        }
    })

})

app.listen(PORT, () => {
    console.log("Server is Running @ ", PORT);
})