const express = require("express");

const {
  createTicket,
  getStats,
  getTickets,
  getTicketById,
  updateTicket,
  bulkCreateTickets,
  addComment,
} = require("../controllers/ticketController");

const router = express.Router();

router.post("/", createTicket);

router.get("/stats", getStats);

router.get("/", getTickets);

router.get("/:id", getTicketById);

router.patch("/:id", updateTicket);

router.post("/bulk", bulkCreateTickets);

router.post("/:id/comments", addComment);

module.exports = router;