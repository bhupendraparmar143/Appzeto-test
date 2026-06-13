import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  getTicketById,
  updateTicket,
  addComment,
} from "../services/api";

import StatusDropdown from "../components/StatusDropdown";
import CommentBox from "../components/CommentBox";

const TicketDetail = () => {
  const { id } = useParams();

  const [ticket, setTicket] = useState(null);

  const [selectedStatus, setSelectedStatus] =
    useState("");

  const fetchTicket = async () => {
    const res = await getTicketById(id);

    setTicket(res.data);
  };

  useEffect(() => {
    fetchTicket();
  }, []);

  const handleStatusUpdate = async () => {
    try {
      const res = await updateTicket(id, {
        status: selectedStatus,
        version: ticket.version,
      });

      setTicket(res.data);

      alert("Status Updated");
    } catch (error) {
      if (
        error.response?.status === 409
      ) {
        alert(
          "Conflict Detected. Refreshing latest data."
        );

        setTicket(
          error.response.data.currentTicket
        );
      }
    }
  };

  const handleComment = async (text) => {
    try {
      const res = await addComment(id, {
        text,
      });

      setTicket(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!ticket) return <h2>Loading...</h2>;

  return (
    <div className="detail-page">
      <h1>{ticket.title}</h1>

      <p>{ticket.description}</p>

      <p>
        <strong>Status:</strong>{" "}
        {ticket.status}
      </p>

      <p>
        <strong>Priority:</strong>{" "}
        {ticket.priority}
      </p>

      <p>
        <strong>Agent:</strong>{" "}
        {ticket.assignedAgent?.name ||
          "Unassigned"}
      </p>

      <StatusDropdown
        ticket={ticket}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        onUpdate={handleStatusUpdate}
      />

      <hr />

      <h2>Comments</h2>

      <CommentBox onAdd={handleComment} />

      {ticket.comments?.map((comment) => (
        <div
          key={comment._id}
          className="comment"
        >
          {comment.text}
        </div>
      ))}

      <hr />

      <h2>History</h2>

      {ticket.history?.map((item) => (
        <div
          key={item._id}
          className="history-item"
        >
          <strong>{item.action}</strong>

          <p>{item.message}</p>
        </div>
      ))}
    </div>
  );
};

export default TicketDetail;