
const express = require("express");
const router = express.Router();
const db = require("../config/db");
const verifyToken = require("../middleware/authMiddleware");

// POST: Create a booking for logged-in user
router.post("/", verifyToken, (req, res) => {
    const {
        name,
        email,
        phone,
        destination,
        travelDate,
        travelers
    } = req.body;

    if (
        !name ||
        !email ||
        !phone ||
        !destination ||
        !travelDate ||
        !travelers
    ) {
        return res.status(400).json({
            success: false,
            message: "All booking fields are required."
        });
    }

    const numberOfTravelers = Number(travelers);

    if (
        !Number.isInteger(numberOfTravelers) ||
        numberOfTravelers < 1 ||
        numberOfTravelers > 10
    ) {
        return res.status(400).json({
            success: false,
            message: "Travelers must be between 1 and 10."
        });
    }

    const userId = req.user.userId;

    const findDestination =
        "SELECT destination_id FROM destinations WHERE name = ? LIMIT 1";

    db.query(findDestination, [destination], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: "Error finding destination."
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Destination not found."
            });
        }

        const destinationId = results[0].destination_id;

        const insertBooking = `
            INSERT INTO bookings
            (user_id, destination_id, full_name, email, phone, travel_date, travelers)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            userId,
            destinationId,
            name.trim(),
            email.trim(),
            phone,
            travelDate,
            numberOfTravelers
        ];

        db.query(insertBooking, values, (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    success: false,
                    message: "Unable to save booking."
                });
            }

            res.status(201).json({
                success: true,
                message: "Booking saved successfully!",
                bookingId: result.insertId
            });
        });
    });
});

// GET: Fetch bookings of logged-in user
router.get("/my-bookings", verifyToken, (req, res) => {
    const userId = req.user.userId;

    const sql = `
        SELECT
            b.booking_id,
            b.full_name,
            b.email,
            b.phone,
            b.travel_date,
            b.travelers,
            b.booking_status,
            b.created_at,
            d.name AS destination,
            d.state,
            d.price
        FROM bookings b
        JOIN destinations d
            ON b.destination_id = d.destination_id
        WHERE b.user_id = ?
        ORDER BY b.created_at DESC
    `;

    db.query(sql, [userId], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: "Unable to fetch bookings."
            });
        }

        res.json({
            success: true,
            count: results.length,
            bookings: results
        });
    });
});

// PATCH: Cancel a pending booking
router.patch("/:bookingId/cancel", verifyToken, (req, res) => {
    const userId = req.user.userId;
    const bookingId = Number(req.params.bookingId);

    if (!Number.isInteger(bookingId) || bookingId < 1) {
        return res.status(400).json({
            success: false,
            message: "Invalid booking ID."
        });
    }

    const sql = `
        UPDATE bookings
        SET booking_status = 'Cancelled'
        WHERE booking_id = ?
          AND user_id = ?
          AND booking_status = 'Pending'
    `;

    db.query(sql, [bookingId, userId], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: "Unable to cancel booking."
            });
        }

        if (result.affectedRows === 0) {
            return res.status(400).json({
                success: false,
                message: "Booking not found or cannot be cancelled."
            });
        }

        res.json({
            success: true,
            message: "Booking cancelled successfully."
        });
    });
});

module.exports = router;
