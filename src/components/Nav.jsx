import { navLinks } from '../data/site';

export default function Nav() {
  return (
    <nav>
      <a href="#hero" className="nav-logo">
        edmond<span>.nzivugira</span>
      </a>
      <ul>
        {navLinks.map((link) => (
          <li key={link}>
            <a href={`#${link}`}>{link}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
