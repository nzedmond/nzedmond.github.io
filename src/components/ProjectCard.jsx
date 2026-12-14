import FadeIn from './FadeIn';
import Tag from './Tag';

export default function ProjectCard({ index, name, description, tags = [], status, link }) {
  const upcoming = status === 'upcoming';
  const clickable = link && !upcoming;

  const classes = ['project-card', upcoming && 'is-upcoming', clickable && 'is-link']
    .filter(Boolean)
    .join(' ');

  const linkProps = clickable ? { href: link, target: '_blank', rel: 'noreferrer' } : {};

  return (
    <FadeIn as={clickable ? 'a' : 'div'} className={classes} {...linkProps}>
      <div className="project-num">{String(index + 1).padStart(2, '0')}</div>
      <div className="project-name">{name}</div>
      <p className="project-desc">{description}</p>
      <div className="project-tags">
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </FadeIn>
  );
}
