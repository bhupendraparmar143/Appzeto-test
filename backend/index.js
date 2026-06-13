const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());


app.get("/", (req, res) => {
  res.send("API Running...");
});

const ticketRoutes = require("./routes/ticketRoutes");

app.use("/api/tickets", ticketRoutes);

const PORT = process.env.PORT || 5000;

app.listen(5000, () => {
  console.log("Server Running on port", PORT);
});