export default function TeamCard({ member, index, onClick }) {
  const maxSkills = 3;
  const extra = member.skills.length - maxSkills;

  return (
    <div
      className="team-card"
      onClick={onClick}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="card-top">
        <div className="avatar-wrap">
          <div className="avatar">
            <img src={member.avatar} alt={member.name} />
          </div>
          <span className={`status-dot ${member.status}`} title={member.status} />
        </div>
        <div className="card-info">
          <div className="card-name">{member.name}</div>
          <div className="card-role">{member.role}</div>
          <div className="card-dept">{member.department}</div>
        </div>
      </div>
      <div className="card-location">
        <span>📍</span> {member.location}
      </div>
      <div className="skills-list">
        {member.skills.slice(0, maxSkills).map(skill => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
        {extra > 0 && <span className="skill-more">+{extra} more</span>}
      </div>
    </div>
  );
}
