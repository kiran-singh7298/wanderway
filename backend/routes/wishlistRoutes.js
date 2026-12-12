
const express = require("express");
const router = express.Router();

const db = require("../config/db");
const verifyToken = require("../middleware/authMiddleware");

// GET: Fetch logged-in user's wishlist
router.get("/", verifyToken, (req, res) => {
    const userId = req.user.userId;

    const sql = `
        SELECT
            w.wishlist_id,
            d.destination_id,
            d.name,
            d.state,
            d.category,
            d.description,
            d.price,
            d.duration,
            d.rating
        FROM wishlist w
        JOIN destinations d
            ON w.destination_id = d.destination_id
        WHERE w.user_id = ?
        ORDER BY w.wishlist_id DESC
    `;

    db.query(sql, [userId], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: "Unable to fetch wishlist."
            });
        }

        res.json({
            success: true,
            count: results.length,
            wishlist: results
        });
    });
});

// POST: Add destination to wishlist
router.post("/", verifyToken, (req, res) => {
    const userId = req.user.userId;
    const { destination_id } = req.body;

    if (!destination_id) {
        return res.status(400).json({
            success: false,
            message: "Destination ID is required."
        });
    }

    const checkSql = `
        SELECT wishlist_id
        FROM wishlist
        WHERE user_id = ? AND destination_id = ?
    `;

    db.query(checkSql, [userId, destination_id], (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Unable to check wishlist."
            });
        }

        if (results.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Destination is already in your wishlist."
            });
        }

        const insertSql = `
            INSERT INTO wishlist (user_id, destination_id)
            VALUES (?, ?)
        `;

        db.query(insertSql, [userId, destination_id], (insertErr) => {
            if (insertErr) {
                console.error(insertErr);
                return res.status(500).json({
                    success: false,
                    message: "Unable to add destination."
                });
            }

            res.status(201).json({
                success: true,
                message: "Destination added to wishlist."
            });
        });
    });
});

// DELETE: Remove destination from wishlist
router.delete("/:destinationId", verifyToken, (req, res) => {
    const userId = req.user.userId;
    const destinationId = req.params.destinationId;

    const sql = `
        DELETE FROM wishlist
        WHERE user_id = ? AND destination_id = ?
    `;

    db.query(sql, [userId, destinationId], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: "Unable to remove destination."
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Destination not found in wishlist."
            });
        }

        res.json({
            success: true,
            message: "Destination removed from wishlist."
        });
    });
});

module.exports = router;
