const bookingModel = require('../models/bookingModel');

exports.createBooking = async (req, res) => {
  const { car_id, start_date, end_date, total_price } = req.body;
  const user_id = req.user.id;
  try {
    const booking = await bookingModel.createBooking(user_id, car_id, start_date, end_date, total_price);
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create booking', details: err.message });
  }
};

exports.getBookingsByUser = async (req, res) => {
  const user_id = req.user.id;
  try {
    const bookings = await bookingModel.getBookingsByUser(user_id);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bookings', details: err.message });
  }
};

exports.cancelBooking = async (req, res) => {
  const { id } = req.params;
  try {
    const booking = await bookingModel.cancelBooking(id);
    res.json(booking);
  } catch (err) {
    res.status(400).json({ error: 'Failed to cancel booking', details: err.message });
  }
};
