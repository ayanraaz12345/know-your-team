export default function StatsBar({ stats }) {
  return (
    <div className="stats-bar">
      <div className="stat-item">
        <div className="stat-num">{stats.totalMembers}</div>
        <div className="stat-label">Total Members</div>
      </div>
      <div className="stat-item">
        <div className="stat-num" style={{ color: 'var(--online)' }}>{stats.online}</div>
        <div className="stat-label">Online</div>
      </div>
      <div className="stat-item">
        <div className="stat-num" style={{ color: 'var(--away)' }}>{stats.away}</div>
        <div className="stat-label">Away</div>
      </div>
      <div className="stat-item">
        <div className="stat-num">{stats.departments}</div>
        <div className="stat-label">Departments</div>
      </div>
    </div>
  );
}