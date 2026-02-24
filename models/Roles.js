const mongoose = require("mongoose");

const rolesSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    enum: ["MANAGER", "SUPPORT", "USER"],
  },
});

const Roles = mongoose.model("Roles", rolesSchema);

module.exports = Roles;