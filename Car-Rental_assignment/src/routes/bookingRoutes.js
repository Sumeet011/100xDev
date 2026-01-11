const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const authenticateToken = require('../middleware/auth');

router.post('/', authenticateToken, bookingController.createBooking);
router.get('/my', authenticateToken, bookingController.getBookingsByUser);
router.patch('/:id/cancel', authenticateToken, bookingController.cancelBooking);

module.exports = router;
