export default function Section({ eyebrow, title, intro, inverse, children }) {
  return (
    <section className={`section${inverse ? ' inverse' : ''}`}>
      <div className="container">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        {title && <h2>{title}</h2>}
        {intro && <p>{intro}</p>}
        {children}
      </div>
    </section>
  );
}
