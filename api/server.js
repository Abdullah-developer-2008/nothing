const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// ==========================================================================
// Middlewares Pipeline Configuration
// ==========================================================================
app.use(cors()); // Permits incoming requests from your frontend origin configurations
app.use(express.json()); // Parses incoming applications/json request body buffers

// ==========================================================================
// Nodemailer Transport Instance Assembly
// ==========================================================================
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Verify connection configuration setup status on engine boot
transporter.verify((error, success) => {
    if (error) {
        console.error('❌ Nodemailer configuration error:', error.message);
    } else {
        console.log('🚀 Mailer Transport server ready to deliver notifications.');
    }
});

// ==========================================================================
// API Endpoint Post Handler Pipeline
// ==========================================================================
app.post('/api/consultation', async (req, res) => {
    try {
        // Extract parameters safely from request bodies matching payload data structures
        const { fullName, phone, email, city, serviceType, message } = req.body;

        // 1. Backend Input Validation Checks Guard Matrix
        if (!fullName || !phone || !city || !serviceType) {
            return res.status(400).json({
                success: false,
                message: "Missing required inputs. Please ensure Name, Phone, City, and Service Type fields are filled."
            });
        }

        // 2. Structuring Text Body Email Notification Composition Template
        const emailContentText = `
New Consultation Request Received:

Name: ${fullName}
Phone: ${phone}
Email: ${email || 'Not Provided'}
City: ${city}
Service Type: ${serviceType}
Message: ${message || 'No additional project description details written.'}
        `.trim();

        // 3. Mail Envelope Package Options Setup Parameters
        const mailOptions = {
            from: `"Website Consultation Engine" <${process.env.EMAIL_USER}>`,
            to: 'abdullah7qow@gmail.com', // Explicit Destination Route Request Goal address
            replyTo: email || undefined,   // Allows you to click "Reply" directly to respond to the customer if email was provided
            subject: 'New Consultation Request from Website',
            text: emailContentText
        };

        // 4. Dispatch Operation Block Action Pipeline Execution
        await transporter.sendMail(mailOptions);

        // 5. Build and transmit status codes reporting completion back out to clients
        return res.status(200).json({
            success: true,
            message: "Email sent successfully"
        });

    } catch (error) {
        console.error('⚠️ Processing failure caught during email distribution execution:', error);
        
        return res.status(500).json({
            success: false,
            message: "An internal system error occurred while attempting to submit your request. Please try again later."
        });
    }
});

// Start checking layout hooks loops
app.listen(PORT, () => {
    console.log(`📡 Server runtime online active listening on channel route: http://localhost:${PORT}`);
});