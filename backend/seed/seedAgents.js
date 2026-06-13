const Agent = require("../models/Agent");

async function seedAgents() {
  const count = await Agent.countDocuments();

  if (count === 0) {
    await Agent.insertMany([
      {
        name: "Riya",
        maxLoad: 3,
      },
      {
        name: "Karan",
        maxLoad: 4,
      },
      {
        name: "Dev",
        maxLoad: 5,
      },
    ]);

    console.log("Agents Seeded");
  }
}

module.exports = seedAgents;