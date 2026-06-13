const Ticket = require("../models/Ticket");
const { getBestAgent } = require("../services/assignmentService");
const { assignQueuedTicket } = require("../services/queueService");

const createTicket = async (req, res) => {
    console.log("REQUEST BODY =>", req.body);
    try {
        console.log("REQUEST BODY =>", req.body);

        const {
            title,
            description,
            category,
            priority,
        } = req.body;

        if (!title?.trim()) {
            return res.status(400).json({
                message: "Title is required",
            });
        }

        if (title.trim().length < 5) {
            return res.status(400).json({
                message:
                    "Title must be at least 5 characters",
            });
        }

        if (title.trim().length > 100) {
            return res.status(400).json({
                message:
                    "Title cannot exceed 100 characters",
            });
        }

        if (!description?.trim()) {
            return res.status(400).json({
                message: "Description is required",
            });
        }

        if (description.trim().length < 20) {
            return res.status(400).json({
                message:
                    "Description must be at least 20 characters",
            });
        }

        const agent = await getBestAgent();

        const ticket = new Ticket({
            title: title.trim(),
            description: description.trim(),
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
const bulkCreateTickets = async (req, res) => {
    try {
        const createdTickets = [];

        for (const item of req.body) {
            const agent = await getBestAgent();

            const ticket = new Ticket({
                title: item.title,
                description: item.description,
                category: item.category,
                priority: item.priority,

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

            createdTickets.push(ticket);
        }

        res.status(201).json(createdTickets);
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

const validTransitions = {
    Open: ["In Progress"],
    "In Progress": ["Resolved"],
    Resolved: ["Closed", "In Progress"],
    Closed: [],
    Queued: ["Open"]
};

// const { assignQueuedTicket } = require("../services/queueService");

const updateTicket = async (req, res) => {
    try {
        const { status, version } = req.body;

        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found",
            });
        }

        // Optimistic Locking
        if (version !== ticket.version) {
            return res.status(409).json({
                message: "Version mismatch",
                currentTicket: ticket,
            });
        }

        // State Machine Validation
        const allowed =
            validTransitions[ticket.status] || [];

        if (!allowed.includes(status)) {
            return res.status(400).json({
                message: `Invalid status transition from ${ticket.status} to ${status}`,
            });
        }

        // Check whether agent load is being freed
        const wasActive =
            ticket.status === "Open" ||
            ticket.status === "In Progress";

        const oldStatus = ticket.status;

        ticket.status = status;

        ticket.version += 1;

        ticket.history.push({
            action: "STATUS_CHANGED",
            message: `${oldStatus} → ${status}`,
        });

        await ticket.save();

        await ticket.populate("assignedAgent");

        // Auto assign oldest queued ticket
        if (
            wasActive &&
            (status === "Resolved" ||
                status === "Closed")
        ) {
            if (ticket.assignedAgent) {
                await assignQueuedTicket(
                    ticket.assignedAgent._id,
                    ticket.assignedAgent.name
                );
            }
        }

        res.json(ticket);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const addComment = async (req, res) => {
    try {
        const { text } = req.body;

        const ticket = await Ticket.findById(
            req.params.id
        );

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found",
            });
        }

        if (ticket.status === "Closed") {
            return res.status(400).json({
                message:
                    "Cannot comment on closed ticket",
            });
        }

        if (!text || text.trim().length < 3) {
            return res.status(400).json({
                message:
                    "Comment must be at least 3 characters",
            });
        }

        ticket.comments.push({
            text,
        });

        ticket.version += 1;

        ticket.history.push({
            action: "COMMENT_ADDED",
            message: text,
        });

        await ticket.save();

        res.json(ticket);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};
module.exports = {
    createTicket,
    getStats,
    getTickets,
    getTicketById,
    updateTicket,
    bulkCreateTickets,
    addComment,
};