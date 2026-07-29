import { useReveal } from '../../hooks/useReveal';
import './Section.css';

export default function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = '',
  tight = false,
  reveal = true,
}) {
  const { ref, className: revealClass } = useReveal();

  return (
    <section
      id={id}
      ref={reveal ? ref : undefined}
      className={`section ${tight ? 'section--tight' : ''} ${reveal ? revealClass : ''} ${className}`.trim()}
    >
      <div className="container section__inner">
        {(eyebrow || title || lead) && (
          <header className="section__header">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2 className="section__title">{title}</h2>}
            {lead && <p className="lead section__lead">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
