const express = require('express');
const router = express.Router();
console.log('DOCTORS ROUTES FILE LOADED');

const doctors = [
    {
        id: 1,
        name: 'Dr. Ananya',
        specialization: 'Cardiology'
    },
    {
        id: 2,
        name: 'Dr. Kumar',
        specialization: 'Neurology'
    },
    {
        id: 3,
        name: 'Dr. Priya',
        specialization: 'Dermatology'
    }
];
router.get('/health', (req, res) => {
    res.json({ status: 'Doctors Route OK' });
});

router.get('/', (req, res) => {
    res.json(doctors);
});
router.get('/test', (req, res) => {
    res.json({
        message: 'ID route working'
    });
});
router.get('/:id', (req, res) => {
    const doctor = doctors.find(
        d => String(d.id) === String(req.params.id)
    );

    if (!doctor) {
        return res.status(404).json({
            message: 'Doctor not found'
        });
    }

    res.status(200).json(doctor);
});
module.exports = router;





