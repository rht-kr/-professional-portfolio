
const Message = require("../models/Message");

const sendNotificationEmail = async ({ name, email, subject, message }) => {
    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_FROM_EMAIL) {
        return { sent: false, status: "not_configured" };
    }

    try {
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: process.env.CONTACT_FROM_EMAIL,
                to: [process.env.CONTACT_TO_EMAIL || "rht.kr16@gmail.com"],
                reply_to: email,
                subject: subject || `Portfolio message from ${name}`,
                text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
            }),
            signal: AbortSignal.timeout(12000),
        });

        if (!response.ok) {
            const providerMessage = await response.text().catch(() => "");
            console.error(`Contact email provider returned HTTP ${response.status}: ${providerMessage.slice(0, 500)}`);
            return { sent: false, status: "failed" };
        }
        return { sent: true, status: "sent" };
    } catch (error) {
        console.error(`Contact email delivery failed: ${error.message}`);
        return { sent: false, status: "failed" };
    }
};

const createMessage = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "Name, email and message are required"
            });
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanMessage = message.trim();

        if (
            !cleanName ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
            !cleanMessage
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid contact details"
            });
        }

        if (
            cleanName.length > 100 ||
            cleanEmail.length > 254 ||
            cleanMessage.length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message: "Input is too long"
            });
        }

        const newMessage = await Message.create({
            name: cleanName,
            email: cleanEmail,
            subject: (subject || "").trim().slice(0, 150),
            message: cleanMessage
        });
        const emailResult = await sendNotificationEmail({
            name: cleanName,
            email: cleanEmail,
            subject: (subject || "").trim().slice(0, 150),
            message: cleanMessage,
        });

        res.status(201).json({
            success: true,
            message: "Message received successfully",
            emailSent: emailResult.sent,
            emailStatus: emailResult.status,
            data: newMessage
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to send message"
        });
    }
};

module.exports = { createMessage };
