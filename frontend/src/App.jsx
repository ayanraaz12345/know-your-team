import { useState, useEffect } from "react";
import TeamCard from "./components/TeamCard";
import StatsBar from "./components/StatsBar";
import FilterBar from "./components/FilterBar";
import MemberModal from "./components/MemberModal";
import "./App.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function App() {
  const [members, setMembers] = useState([]);
  const [stats, setStats] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (filterDept) params.set("department", filterDept);
    if (filterStatus) params.set("status", filterStatus);

    Promise.all([
      fetch(`${API}/api/team?${params}`).then(r => r.json()),
      fetch(`${API}/api/stats`).then(r => r.json()),
      fetch(`${API}/api/departments`).then(r => r.json()),
    ]).then(([team, statsRes, deptRes]) => {
      setMembers(team.data || []);
      setStats(statsRes.data);
      setDepartments(deptRes.data || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [search, filterDept, filterStatus]);

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">◈</span>
            <span className="logo-text">Know<em>Your</em>Team</span>
          </div>
          <nav className="nav-pills">
            <span className="pill active">Directory</span>
            <span className="pill">Org Chart</span>
            <span className="pill">Skills</span>
          </nav>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <h1 className="hero-title">
            Your team,<br />
            <span className="gradient-text">fully visible.</span>
          </h1>
          <p className="hero-sub">
            Discover who's who, what they do, and how to connect.
          </p>
        </section>

        {stats && <StatsBar stats={stats} />}

        <FilterBar
          search={search} setSearch={setSearch}
          departments={departments} filterDept={filterDept} setFilterDept={setFilterDept}
          filterStatus={filterStatus} setFilterStatus={setFilterStatus}
        />

        {loading ? (
          <div className="loader-grid">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton-card" />)}
          </div>
        ) : (
          <div className="team-grid">
            {members.map((m, i) => (
              <TeamCard key={m.id} member={m} index={i} onClick={() => setSelected(m)} />
            ))}
            {members.length === 0 && (
              <div className="empty">No team members match your filters.</div>
            )}
          </div>
        )}
      </main>

      {selected && <MemberModal member={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
