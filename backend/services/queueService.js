const Ticket = require("../models/Ticket");

const assignQueuedTicket = async (
  agentId,
  agentName
) => {
  const oldestQueuedTicket =
    await Ticket.findOne({
      status: "Queued",
    }).sort({
      createdAt: 1,
    });

  if (!oldestQueuedTicket) {
    return;
  }

  oldestQueuedTicket.assignedAgent =
    agentId;

  oldestQueuedTicket.status = "Open";

  oldestQueuedTicket.version += 1;

  oldestQueuedTicket.history.push({
    action: "AUTO_ASSIGNED",
    message: `Assigned from queue to ${agentName}`,
  });

  await oldestQueuedTicket.save();
};

module.exports = {
  assignQueuedTicket,
};