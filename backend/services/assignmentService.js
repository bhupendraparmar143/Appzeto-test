const Agent = require("../models/Agent");
const Ticket = require("../models/Ticket");

const getBestAgent = async () => {
  const agents = await Agent.find();

  let selectedAgent = null;

  for (const agent of agents) {
    const activeTickets = await Ticket.countDocuments({
      assignedAgent: agent._id,
      status: {
        $in: ["Open", "In Progress"],
      },
    });

    const loadPercentage =
      activeTickets / agent.maxLoad;

    agent.currentLoad = activeTickets;
    agent.loadPercentage = loadPercentage;
  }

  const availableAgents = agents.filter(
    (agent) => agent.currentLoad < agent.maxLoad
  );

  if (!availableAgents.length) {
    return null;
  }

  availableAgents.sort((a, b) => {
    if (a.loadPercentage !== b.loadPercentage) {
      return a.loadPercentage - b.loadPercentage;
    }

    if (a.currentLoad !== b.currentLoad) {
      return a.currentLoad - b.currentLoad;
    }

    return a.name.localeCompare(b.name);
  });

  return availableAgents[0];
};

module.exports = {
  getBestAgent,
};