export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-grid" />
      <div className="hero-content">
        <div className="hero-tag">
          Available for opportunities <span className="blink" />
        </div>
        <h1>
          Edmond
          <br />
          <span className="accent">Nzivugira</span>
        </h1>
        <p className="hero-sub">Computer Science Student — Colgate University</p>
        <p className="hero-desc">
          Finding a gray area between media arts and software engineering. Currently building
          interdisciplinary collaboration platforms and video software algorithms.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View projects</a>
          <a href="#contact" className="btn btn-outline">Get in touch</a>
        </div>
      </div>
    </section>
  );
}
