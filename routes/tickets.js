const express = require("express");
const router = express.Router();
const Tickets = require("../models/Tickets");

router.get("/", async (req, res) => {
    const tickets = await Tickets.find().populate("created_by").populate("assigned_to");
    res.json(tickets);
});

router.post("/", async (req, res) => {
    const { title, description, priority, created_by } = req.body;
    const ticket = await Tickets.create({ title, description, priority, created_by });
    res.status(201).json(ticket);
});

router.patch("/:id", async (req, res) => {
    const ticket = await Tickets.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });
    res.json(ticket);
});

router.delete("/:id", async (req, res) => {
    const ticket = await Tickets.findByIdAndDelete(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });
    res.status(204).send();
});

module.exports = router;
