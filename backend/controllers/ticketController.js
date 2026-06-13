const Ticket = require("../models/Ticket");
const { getBestAgent } = require("../services/assignmentService");

const createTicket = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            priority,
        } = req.body;

        if (
            !title ||
            title.length < 5 ||
            title.length > 100
        ) {
            return res.status(400).json({
                message:
                    "Title must be between 5 and 100 characters",
            });
        }

        if (
            !description ||
            description.length < 20
        ) {
            return res.status(400).json({
                message:
                    "Description must be at least 20 characters",
            });
        }

        const agent = await getBestAgent();

        const ticket = new Ticket({
            title,
            description,
            category,
            priority,
            version: 1,
            status: agent ? "Open" : "Queued",
            assignedAgent: agent?._id || null,
            history: [
                {
                    action: "CREATED",
                    message: "Ticket created",
                },
            ],
        });

        if (agent) {
            ticket.history.push({
                action: "ASSIGNED",
                message: `Assigned to ${agent.name}`,
            });
        }

        await ticket.save();

        await ticket.populate("assignedAgent");

        res.status(201).json(ticket);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getStats = async (req, res) => {
    try {
        const stats = await Ticket.aggregate([
            {
                $facet: {
                    statusCounts: [
                        {
                            $group: {
                                _id: "$status",
                                count: { $sum: 1 },
                            },
                        },
                    ],
                    priorityCounts: [
                        {
                            $group: {
                                _id: "$priority",
                                count: { $sum: 1 },
                            },
                        },
                    ],
                },
            },
        ]);

        res.json(stats[0]);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getTickets = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 6,
            status,
            priority,
            search,
            sort = "newest",
        } = req.query;

        const query = {};

        if (status) {
            query.status = status;
        }

        if (priority) {
            query.priority = priority;
        }

        if (search) {
            query.title = {
                $regex: search,
                $options: "i",
            };
        }
        if (sort === "priority") {
            const tickets = await Ticket.aggregate([
                { $match: query },
                {
                    $addFields: {
                        priorityOrder: {
                            $switch: {
                                branches: [
                                    { case: { $eq: ["$priority", "Critical"] }, then: 1 },
                                    { case: { $eq: ["$priority", "High"] }, then: 2 },
                                    { case: { $eq: ["$priority", "Medium"] }, then: 3 },
                                ],
                                default: 4,
                            },
                        },
                    },
                },
                { $sort: { priorityOrder: 1 } },
                { $skip: (page - 1) * Number(limit) },
                { $limit: Number(limit) },
            ]);

            const total = await Ticket.countDocuments(query);

            return res.json({
                tickets,
                totalPages: Math.ceil(total / limit),
                totalTickets: total,
            });
        }
        let sortOption = {
            createdAt: -1,
        };

        if (sort === "oldest") {
            sortOption = {
                createdAt: 1,
            };
        }

        const tickets = await Ticket.find(query)
            .populate("assignedAgent")
            .sort(sortOption)
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const total = await Ticket.countDocuments(
            query
        );

        res.json({
            tickets,
            totalPages: Math.ceil(total / limit),
            totalTickets: total,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getTicketById = async (
    req,
    res
) => {
    const ticket = await Ticket.findById(
        req.params.id
    ).populate("assignedAgent");

    if (!ticket) {
        return res
            .status(404)
            .json({ message: "Not found" });
    }

    res.json(ticket);
};

module.exports = {
    createTicket,
    getStats,
    getTickets,
    getTicketById,
};