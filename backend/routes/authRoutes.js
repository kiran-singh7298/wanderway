const verifyToken = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

// POST: Register a new user
router.post("/register", async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        if (fullName.trim().length < 2 || fullName.trim().length > 50) {
            return res.status(400).json({
                success: false,
                message: "Name must contain 2 to 50 characters."
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters."
            });
        }

        // Check whether email already exists
        db.query(
            "SELECT user_id FROM users WHERE email = ?",
            [email.trim()],
            async (err, results) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({
                        success: false,
                        message: "Database error."
                    });
                }

                if (results.length > 0) {
                    return res.status(409).json({
                        success: false,
                        message: "Email is already registered."
                    });
                }

                // Hash the password
                const hashedPassword = await bcrypt.hash(password, 10);

                const sql = `
                    INSERT INTO users (full_name, email, password_hash)
                    VALUES (?, ?, ?)
                `;

                db.query(
                    sql,
                    [fullName.trim(), email.trim(), hashedPassword],
                    (insertError, result) => {
                        if (insertError) {
                            console.error(insertError);
                            return res.status(500).json({
                                success: false,
                                message: "Unable to register user."
                            });
                        }

                        res.status(201).json({
                            success: true,
                            message: "Registration successful!",
                            userId: result.insertId
                        });
                    }
                );
            }
        );
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Server error during registration."
        });
    }
});

// POST: Login user
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required."
        });
    }

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email.trim()],
        async (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    success: false,
                    message: "Database error."
                });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password."
                });
            }

            const user = results[0];

            const passwordMatch = await bcrypt.compare(
                password,
                user.password_hash
            );

            if (!passwordMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password."
                });
            }

            const token = jwt.sign(
                {
                    userId: user.user_id,
                    email: user.email
                },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );

            res.json({
                success: true,
                message: "Login successful!",
                token,
                user: {
                    userId: user.user_id,
                    fullName: user.full_name,
                    email: user.email
                }
            });
        }
    );
});
// GET: Protected user profile
router.get("/profile", verifyToken, (req, res) => {
    const userId = req.user.userId;

    db.query(
        "SELECT user_id, full_name, email, created_at FROM users WHERE user_id = ?",
        [userId],
        (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    success: false,
                    message: "Database error."
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "User not found."
                });
            }

            res.json({
                success: true,
                user: results[0]
            });
        }
    );
});
module.exports = router;
