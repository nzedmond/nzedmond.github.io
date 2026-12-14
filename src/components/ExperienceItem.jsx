export default function ExperienceItem({ period, role, org, description, placeholder }) {
  return (
    <div className={`exp-item ${placeholder ? 'is-placeholder' : ''}`}>
      <div className="exp-period">{period}</div>
      <div>
        <div className="exp-role">{role}</div>
        <div className="exp-org">{org}</div>
        {description && <div className="exp-desc">{description}</div>}
      </div>
    </div>
  );
}
