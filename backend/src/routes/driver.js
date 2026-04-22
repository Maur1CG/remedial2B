import express from 'express';
import driverController from '../controller/driverController.js';

const router = express.Router();

router.route("/")
.get(driverController.getAllDrivers);

router.route("/:id")
.put(driverController.updateDriver)
.delete(driverController.deleteDriver);

export default router; 