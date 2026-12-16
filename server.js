require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authroutes');
const doctorsRoutes = require('./routes/doctorsroutes');
const patientRoutes = require('./routes/patientroutes');

const app = express();

// JSON Middleware
app.use(express.json());

// Authentication Routes
app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorsRoutes);
app.use('/api/patients', patientRoutes);

// Home Route
app.get('/', (req, res) => {
    res.json({
        message: 'Hospital Management API is running'
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        message: 'Internal server error'
    });
});

const PORT = process.env.PORT || 5000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Database connection failed:', error.message);
        process.exit(1);
    });