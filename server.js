const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config(); // Load variables from .env for local development

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Configure your email transporter
const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

app.post("/send-email", (req, res) => {
    const { to, subject, text } = req.body;

    if (!to || !subject || !text) {
        return res
            .status(400)
            .json({ message: "Missing required fields: to, subject, text" });
    }

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to,
        subject,
        text,
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error("Email sending error:", error);
            return res.status(500).json({
                message: "Failed to send email",
                error: error.toString(),
            });
        }
        res.json({ message: "Email sent successfully", info });
    });
});

app.listen(PORT, () => {
    console.log(`Email backend running at http://localhost:${PORT}`);
});
