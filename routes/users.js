const express = require("express");
const router = express.Router();
const Users = require("../models/Users");
const Roles = require("../models/Roles");

router.get("/", async (req, res) => {
    const users = await Users.find().populate("role_id");
    res.json(users);
});

router.post("/", async (req, res) => {
    const { name, email, password, role_id } = req.body;

    const role = await Roles.findById(role_id);
    if (!role) return res.status(400).json({ message: "Role not found" });

    const user = await Users.create({ name, email, password, role_id });
    res.status(201).json(user);
});

router.delete("/:id", async (req, res) => {
    const user = await Users.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(204).send();
});

module.exports = router;
