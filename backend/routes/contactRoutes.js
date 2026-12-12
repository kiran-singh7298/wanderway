
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// POST: Save a contact message
router.post("/", (req, res) => {
    const { name, email, message } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "All fields are required."
        });
    }

    if (
        !/^[A-Za-z\s'-]{2,50}$/.test(name.trim()) ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ||
        message.trim().length < 10
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter valid contact details."
        });
    }

    const sql = `
        INSERT INTO contact_messages (name, email, message)
        VALUES (?, ?, ?)
    `;

    const values = [
        name.trim(),
        email.trim(),
        message.trim()
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error(err);

            return res.status(500).json({
                success: false,
                message: "Unable to save your message."
            });
        }

        res.status(201).json({
            success: true,
            message: "Your message has been saved successfully!",
            messageId: result.insertId
        });
    });
});

module.exports = router;
