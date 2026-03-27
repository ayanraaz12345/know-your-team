export default function MemberModal({ member, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-avatar">
            <img src={member.avatar} alt={member.name} />
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-name">{member.name}</div>
        <div className="modal-role">{member.role}</div>
        <div className="modal-dept">{member.department}</div>
        <div className="modal-bio">{member.bio}</div>
        <div className="modal-meta">
          <div className="modal-meta-row">
            <span className="modal-meta-label">📍 Location</span>
            <span className="modal-meta-val">{member.location}</span>
          </div>
          <div className="modal-meta-row">
            <span className="modal-meta-label">✉️ Email</span>
            <span className="modal-meta-val">{member.email}</span>
          </div>
          <div className="modal-meta-row">
            <span className="modal-meta-label">📅 Joined</span>
            <span className="modal-meta-val">{new Date(member.joined).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="modal-meta-row">
            <span className="modal-meta-label">● Status</span>
            <span className="modal-meta-val" style={{
              color: member.status === 'online' ? 'var(--online)' : member.status === 'away' ? 'var(--away)' : 'var(--offline)',
              textTransform: 'capitalize'
            }}>{member.status}</span>
          </div>
        </div>
        <div className="modal-skills-title">Skills</div>
        <div className="modal-skills">
          {member.skills.map(s => <span key={s} className="modal-skill-tag">{s}</span>)}
        </div>
      </div>
    </div>
  );
}
