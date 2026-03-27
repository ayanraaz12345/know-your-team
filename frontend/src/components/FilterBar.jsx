export default function FilterBar({ search, setSearch, departments, filterDept, setFilterDept, filterStatus, setFilterStatus }) {
  return (
    <div className="filter-bar">
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          type="text"
          placeholder="Search by name, role, or skill..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <select className="filter-select" value={filterDept} onChange={e => setFilterDept(e.target.value)}>
        <option value="">All Departments</option>
        {departments.map(d => (
          <option key={d.name} value={d.name}>{d.name} ({d.count})</option>
        ))}
      </select>
      <select className="filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
        <option value="">All Status</option>
        <option value="online">🟢 Online</option>
        <option value="away">🟡 Away</option>
        <option value="offline">⚫ Offline</option>
      </select>
    </div>
  );
}
