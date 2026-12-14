import Section from './Section';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <Section id="projects" label="projects" title="What I've Built">
      <div className="projects-grid">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} index={i} {...project} />
        ))}
      </div>
    </Section>
  );
}
