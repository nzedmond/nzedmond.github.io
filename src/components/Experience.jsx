import Section from './Section';
import FadeIn from './FadeIn';
import ExperienceItem from './ExperienceItem';
import { experience } from '../data/experience';

export default function Experience() {
  return (
    <Section id="experience" label="experience" title="Background">
      <FadeIn className="exp-list">
        {experience.map((item) => (
          <ExperienceItem key={item.role} {...item} />
        ))}
      </FadeIn>
    </Section>
  );
}
