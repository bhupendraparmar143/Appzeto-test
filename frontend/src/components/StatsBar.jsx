const StatsBar = ({ stats }) => {
  if (!stats) return null;

  const statusMap = {};

  stats.statusCounts?.forEach((item) => {
    statusMap[item._id] = item.count;
  });

  return (
    <div className="stats-container">
      <div className="stat-card">
        <h3>Open</h3>
        <p>{statusMap["Open"] || 0}</p>
      </div>

      <div className="stat-card">
        <h3>In Progress</h3>
        <p>{statusMap["In Progress"] || 0}</p>
      </div>

      <div className="stat-card">
        <h3>Resolved</h3>
        <p>{statusMap["Resolved"] || 0}</p>
      </div>

      <div className="stat-card">
        <h3>Closed</h3>
        <p>{statusMap["Closed"] || 0}</p>
      </div>

      <div className="stat-card">
        <h3>Queued</h3>
        <p>{statusMap["Queued"] || 0}</p>
      </div>
    </div>
  );
};

export default StatsBar;