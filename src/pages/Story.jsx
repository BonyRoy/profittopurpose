import { useReveal } from '../hooks/useReveal';
import AutoPlayVideo from '../components/ui/AutoPlayVideo';
import { ASSETS, STORY, WHY } from '../data/content';
import './pages.css';
import './Story.css';

function StoryBlock({ eyebrow, title, children, className = '' }) {
  const { ref, className: revealClass } = useReveal();
  return (
    <div ref={ref} className={`story-block ${revealClass} ${className}`.trim()}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}

export default function Story() {
  return (
    <div className="page-shell story-page">
      <div className="container story-page__layout">
        <div className="story-page__top">
          <div className="story-page__copy">
            <header className="story-page__hero">
              <p className="eyebrow">Our story</p>
              <h1>{STORY.title}</h1>
              <p className="lead">{STORY.paragraphs[2]}</p>
            </header>

            <div className="story-page__intro prose">
              {STORY.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <aside className="story-page__media">
            <AutoPlayVideo
              src={ASSETS.videos.product}
              className="story-video"
              aria-label="Profit to Purpose story video"
              aria-hidden={false}
            />
          </aside>
        </div>

        <StoryBlock
          className="story-page__belief"
          eyebrow="Our belief"
          title="Profit is a tool—not the destination"
        >
          <div className="prose">
            {STORY.belief.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {STORY.closing.map((p) => (
              <p key={p} className="prose__emphasis">
                {p}
              </p>
            ))}
            <div className="mantra">
              {STORY.mantra.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <p className="prose__finale">{STORY.finale}</p>
          </div>
        </StoryBlock>

        <StoryBlock className="story-page__why" eyebrow="Part 1" title={WHY.part1.title}>
          <div className="prose">
            {WHY.part1.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </StoryBlock>
      </div>
    </div>
  );
}
