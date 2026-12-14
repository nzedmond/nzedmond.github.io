import Section from './Section';
import SkillGroup from './SkillGroup';
import { skillGroups } from '../data/skills';

export default function Skills() {
  return (
    <Section id="skills" label="skills" title="Tech Stack">
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <SkillGroup key={group.title} {...group} />
        ))}
      </div>
    </Section>
  );
}
