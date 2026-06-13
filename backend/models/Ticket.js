const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    text: String,
  },
  { timestamps: true }
);

const historySchema = new mongoose.Schema(
  {
    action: String,
    message: String,
  },
  { timestamps: true }
);

const ticketSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minlength: 5,
      // maxlength: 10000,
    },

    description: {
      type: String,
      required: true,
      minlength: 20,
    },

    category: {
      type: String,
      enum: ["Bug", "Feature", "Billing", "Other"],
      required: true,
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Open",
        "In Progress",
        "Resolved",
        "Closed",
        "Queued",
      ],
      default: "Open",
    },

    version: {
      type: Number,
      default: 1,
    },

    assignedAgent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Agent",
      default: null,
    },

    comments: [commentSchema],

    history: [historySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ticket", ticketSchema);