// A fake terminal window. `lines` is a list of { cmd, out: string[] }.
export default function Terminal({ lines }) {
  return (
    <>
      <div className="t-bar">
        <div className="t-dot" />
        <div className="t-dot" />
        <div className="t-dot" />
      </div>
      {lines.map(({ cmd, out }, i) => (
        <div key={cmd}>
          {i > 0 && <br />}
          <div>
            <span className="t-prompt">$ </span>
            <span className="t-cmd">{cmd}</span>
          </div>
          {out.map((line, j) => (
            <div key={j} className="t-out">{line}</div>
          ))}
        </div>
      ))}
    </>
  );
}
