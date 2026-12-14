import Section from './Section';
import FadeIn from './FadeIn';
import Terminal from './Terminal';
import { projects } from '../data/projects';

const terminalLines = [
  { cmd: 'whoami', out: ['edmond_nzivugira'] },
  {
    cmd: 'cat skills.txt',
    out: ['python, C, java, assembly,', 'computer systems, networking', 'Raylib 2d game development.'],
  },
  { cmd: 'echo $LOCATION', out: ['Hamilton, NY'] },
  { cmd: 'echo $STATUS', out: [<>building cool stuff <span className="t-cursor">_</span></>] },
];

export default function About() {
  const builtCount = projects.filter((p) => p.status !== 'upcoming').length;

  const stats = [
    { num: `${builtCount}+`, label: 'Projects built' },
    { num: '6+', label: 'Technologies' },
    { num: 'Hamilton, NY', label: 'Based in' },
  ];

  return (
    <Section id="about" label="about" title="Who Am I ?">
      <div className="about-grid">
        <FadeIn className="about-text">
          <p>
            I'm a Computer Science student at Colgate University in Hamilton, NY. I'm interested in
            computer networks and developing networked systems that make life easier and fun.
          </p>
          <p>
            I specialize in systems programming, networking, and low-level development. I enjoy
            tackling problems that require understanding what's happening beneath the abstractions.
          </p>
          <p>
            When I'm not in class, I'm building projects that bridge theory with practice — like
            synchronizing camera feeds across distributed networks.
          </p>
          <div className="stats-row">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn className="terminal-block">
          <Terminal lines={terminalLines} />
        </FadeIn>
      </div>
    </Section>
  );
}
