const pool = require('./db');

async function createBooking(user_id, car_id, start_date, end_date, total_price) {
  try {
    const result = await pool.query(
      'INSERT INTO bookings (user_id, car_id, start_date, end_date, total_price, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [user_id, car_id, start_date, end_date, total_price, 'booked']
    );
    if (result.rows && result.rows.length > 0) {
      return result.rows[0];
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
}

async function getBookingsByUser(user_id) {
  try {
    const result = await pool.query('SELECT * FROM bookings WHERE user_id = $1', [user_id]);
    if (result.rows) {
      return result.rows;
    } else {
      return [];
    }
  } catch (error) {
    return [];
  }
}

async function cancelBooking(booking_id) {
  try {
    const result = await pool.query(
      'UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *',
      ['cancelled', booking_id]
    );
    if (result.rows && result.rows.length > 0) {
      return result.rows[0];
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
}

module.exports = {
  createBooking: createBooking,
  getBookingsByUser: getBookingsByUser,
  cancelBooking: cancelBooking
};
