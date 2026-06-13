const express = require("express");

const {
  createTicket,
  getStats,
  getTickets,
  getTicketById,
} = require("../controllers/ticketController");

const router = express.Router();

router.post("/", createTicket);

router.get("/stats", getStats);

router.get("/", getTickets);

router.get("/:id", getTicketById);

module.exports = router;