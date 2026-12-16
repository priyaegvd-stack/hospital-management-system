const bcrypt = require('bcryptjs');
const User = require('../models/user');

// Patient Dashboard
exports.getDashboard = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'Patient not found'
            });
        }

        res.status(200).json({
            message: 'Patient Dashboard loaded successfully',
            patient: user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Create Patient
exports.createPatient = async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: 'Name and email are required'
            });
        }

        const existingUser = await User.findOne({ email });
        const hashedPassword = await bcrypt.hash('temporaryPassword123', 12);

        if (existingUser) {
            return res.status(400).json({
                message: 'Email already exists'
            });
        }

        const patient = await User.create({
            name,
            email,
            password: hashedPassword,
            role: 'PATIENT'
        });

        res.status(201).json({
            message: 'Patient created successfully',
            patient: {
                id: patient._id,
                name: patient.name,
                email: patient.email,
                role: patient.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};