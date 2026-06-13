import { useEffect, useState } from "react";
import api from "../services/api";

import TicketCard from "../components/TicketCard";
import StatsBar from "../components/StatsBar";
import Filters from "../components/Filters";

const TicketList = () => {
    const [tickets, setTickets] = useState([]);
    const [stats, setStats] = useState(null);

    const [filters, setFilters] = useState({
        search: "",
        status: "",
        priority: "",
        sort: "newest",
        page: 1,
    });

    const [totalPages, setTotalPages] = useState(1);

    const fetchTickets = async () => {
        try {
            const res = await api.get("/tickets", {
                params: {
                    page: filters.page,
                    search: filters.search,
                    status: filters.status,
                    priority: filters.priority,
                    sort: filters.sort,
                },
            });

            setTickets(res.data.tickets);
            setTotalPages(res.data.totalPages);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchStats = async () => {
        try {
            const res = await api.get("/tickets/stats");
            setStats(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, [filters]);

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <div className="container">
            <div className="dashboard-header">
                <div>
                    <h1>Helpdesk Dashboard</h1>
                    <p>Manage and monitor support tickets</p>
                </div>
            </div>

            <StatsBar stats={stats} />

            <Filters
                filters={filters}
                setFilters={setFilters}
            />

            <div className="ticket-list">
                {tickets.length > 0 ? (
                    tickets.map((ticket) => (
                        <TicketCard
                            key={ticket._id}
                            ticket={ticket}
                        />
                    ))
                ) : (
                    <div className="empty-state">
                        No Tickets Found
                    </div>
                )}
            </div>

            <div className="pagination">
                <button
                    disabled={filters.page === 1}
                    onClick={() =>
                        setFilters((prev) => ({
                            ...prev,
                            page: prev.page - 1,
                        }))
                    }
                >
                    Previous
                </button>

                <span>
                    Page {filters.page} of {totalPages}
                </span>

                <button
                    disabled={filters.page === totalPages}
                    onClick={() =>
                        setFilters((prev) => ({
                            ...prev,
                            page: prev.page + 1,
                        }))
                    }
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default TicketList;