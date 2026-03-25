// vaccineRoutes.js
import express from 'express';
import { getVaccinationReminder } from '../controllers/vaccineReminderController.js';
import protect from '../middleware/protect.js'; // Protect middleware for authenticated routes

const router = express.Router();

// Protected route to get vaccination reminders
router.route('/upcoming-reminders').get(protect, getVaccinationReminder);

export default router;
