const StatusDropdown = ({
  ticket,
  selectedStatus,
  setSelectedStatus,
  onUpdate,
}) => {
  return (
    <div>
      <select
        value={selectedStatus}
        onChange={(e) =>
          setSelectedStatus(e.target.value)
        }
      >
        <option value="">
          Select Status
        </option>

        <option value="In Progress">
          In Progress
        </option>

        <option value="Resolved">
          Resolved
        </option>

        <option value="Closed">
          Closed
        </option>
      </select>

      <button onClick={onUpdate}>
        Update Status
      </button>
    </div>
  );
};

export default StatusDropdown;