// const express = require("express");
// const router = express.Router();
// const { sendTelegramMessage } = require("../utils/telegram");
import express from "express";
import User from "../models/user.model.js";
import sendReminderToAllUsers from "../services/vaccinationReminder.js";

const router = express.Router();

// GET /api/test-users — returns users who have telegramChatId set
router.get("/test-users", async (req, res) => {
    try {
        const users = await User.find({ telegramChatId: { $exists: true, $ne: null } });
        res.status(200).json(users);
    } catch (err) {
        console.error("❌ Error fetching users:", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// Temporary route to trigger vaccination reminder manually for testing
router.get("/test-trigger", async (req, res) => {
    try {
        await sendReminderToAllUsers();
        res.status(200).json({ message: "Vaccination reminder triggered successfully." });
    } catch (error) {
        res.status(500).json({ message: "Error triggering vaccination reminder.", error: error.message });
    }
});

export default router;

