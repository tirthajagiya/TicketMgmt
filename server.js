const express = require("express");
const app = express();
require("dotenv").config();
const connectDB = require("./config/db");
const cors = require("cors");

app.use(express.json());
app.use(cors());
connectDB();

const usersRouter = require("./routes/users");
const ticketsRouter = require("./routes/tickets");

app.use("/users", usersRouter);
app.use("/tickets", ticketsRouter);

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});