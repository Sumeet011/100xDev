const carModel = require('../models/carModel');

exports.getAllCars = async (req, res) => {
  try {
    const cars = await carModel.getAllCars();
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch cars', details: err.message });
  }
};

exports.addCar = async (req, res) => {
  const { model, brand, price_per_day } = req.body;
  try {
    const car = await carModel.addCar(model, brand, price_per_day);
    res.status(201).json(car);
  } catch (err) {
    res.status(400).json({ error: 'Failed to add car', details: err.message });
  }
};

exports.updateCarAvailability = async (req, res) => {
  const { id } = req.params;
  const { available } = req.body;
  try {
    const car = await carModel.updateCarAvailability(id, available);
    res.json(car);
  } catch (err) {
    res.status(400).json({ error: 'Failed to update car', details: err.message });
  }
};

exports.deleteCar = async (req, res) => {
  const { id } = req.params;
  try {
    await carModel.deleteCar(id);
    res.json({ message: 'Car deleted' });
  } catch (err) {
    res.status(400).json({ error: 'Failed to delete car', details: err.message });
  }
};
