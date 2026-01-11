const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');
const authenticateToken = require('../middleware/auth');

router.get('/', carController.getAllCars);
router.post('/', authenticateToken, carController.addCar);
router.patch('/:id/availability', authenticateToken, carController.updateCarAvailability);
router.delete('/:id', authenticateToken, carController.deleteCar);

module.exports = router;
