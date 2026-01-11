const pool = require('./db');

const getAllCars = async () => {
  const result = await pool.query('SELECT * FROM cars');
  return result.rows;
};

const addCar = async (model, brand, price_per_day) => {
  const result = await pool.query(
    'INSERT INTO cars (model, brand, price_per_day) VALUES ($1, $2, $3) RETURNING *',
    [model, brand, price_per_day]
  );
  return result.rows[0];
};

const updateCarAvailability = async (car_id, available) => {
  const result = await pool.query(
    'UPDATE cars SET available = $1 WHERE id = $2 RETURNING *',
    [available, car_id]
  );
  return result.rows[0];
};

const deleteCar = async (car_id) => {
  await pool.query('DELETE FROM cars WHERE id = $1', [car_id]);
};

module.exports = { getAllCars, addCar, updateCarAvailability, deleteCar };
