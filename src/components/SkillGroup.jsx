import FadeIn from './FadeIn';

export default function SkillGroup({ title, skills }) {
  return (
    <FadeIn className="skill-group">
      {(inView) => (
        <>
          <div className="skill-group-title">{title}</div>
          {skills.map(({ name, level }) => (
            <div className="skill-item" key={name}>
              <div className="skill-top">
                <span>{name}</span>
                <span>{level}%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-fill" style={{ width: inView ? `${level}%` : '0%' }} />
              </div>
            </div>
          ))}
        </>
      )}
    </FadeIn>
  );
}
