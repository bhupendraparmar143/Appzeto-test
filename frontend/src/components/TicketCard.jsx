import { Link } from "react-router-dom";

const TicketCard = ({ ticket }) => {
    return (
        <div className="ticket-body">

            <div className="ticket-card">
                <div className="ticket-header">
                    <h3>{ticket.title}</h3>

                    <span className={`priority ${ticket.priority}`}>
                        {ticket.priority}
                    </span>
                </div>

                <p>
                    <strong>Category:</strong> {ticket.category}
                </p>

                <p>
                    <strong>Status:</strong> {ticket.status}
                </p>

                <p>
                    <strong>Agent:</strong>{" "}
                    {ticket.assignedAgent?.name || "Unassigned"}
                </p>

                <Link
                    to={`/ticket/${ticket._id}`}
                    className="view-btn"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default TicketCard;