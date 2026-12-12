
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all destinations
router.get("/", (req, res) => {
    const sql = "SELECT * FROM destinations";

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: "Error fetching destinations"
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            destinations: results
        });
    });
});

module.exports = router;
