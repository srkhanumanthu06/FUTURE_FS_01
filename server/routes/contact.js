const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');
const fs = require('fs');

// POST /api/contact
router.post('/', async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ msg: 'Please enter all fields' });
    }

    try {
        const newContact = new Contact({
            name,
            email,
            message,
        });

        await newContact.save();

        // Optional: Send email notification
        // This requires configuring nodemailer with real credentials
        // const transporter = nodemailer.createTransport({ ... });
        // await transporter.sendMail({ ... });

        res.json({ msg: 'Message sent successfully' });
    } catch (err) {
        console.error(err.message);
        fs.appendFileSync('error_log.txt', new Date().toISOString() + ': ' + err.message + '\n' + err.stack + '\n');
        res.status(500).send('Server Error');
    }
});

module.exports = router;
