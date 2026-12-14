export default function Section({ id, label, title, children }) {
  return (
    <section id={id}>
      <p className="section-label">{label}</p>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
