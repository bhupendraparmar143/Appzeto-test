const Filters = ({ filters, setFilters }) => {
  return (
    <div className="filters-container">
      <input
        type="text"
        placeholder="Search Ticket..."
        value={filters.search}
        onChange={(e) =>
          setFilters((prev) => ({
            ...prev,
            search: e.target.value,
            page: 1,
          }))
        }
      />

      <select
        value={filters.status}
        onChange={(e) =>
          setFilters((prev) => ({
            ...prev,
            status: e.target.value,
            page: 1,
          }))
        }
      >
        <option value="">All Status</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
        <option value="Closed">Closed</option>
        <option value="Queued">Queued</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) =>
          setFilters((prev) => ({
            ...prev,
            priority: e.target.value,
            page: 1,
          }))
        }
      >
        <option value="">All Priority</option>
        <option value="Critical">Critical</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select
        value={filters.sort}
        onChange={(e) =>
          setFilters((prev) => ({
            ...prev,
            sort: e.target.value,
          }))
        }
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="priority">Priority</option>
      </select>
    </div>
  );
};

export default Filters;