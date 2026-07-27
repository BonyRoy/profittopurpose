import { Building07, Droplets01, Globe01, Package } from '@untitledui/icons';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import { ASSETS, BOTTLE_STORIES, WHY } from '../data/content';
import './pages.css';

export default function Itose() {
  return (
    <div className="page-shell">
      <header className="page-hero container itose-hero">
        <p className="eyebrow">Product</p>
        <h1>ITOSE</h1>
        <p className="lead">Premium floor cleaner. Purpose in every bottle.</p>
      </header>

      <Section tight>
        <div className="itose-intro">
          <img
            src={ASSETS.itose}
            alt="ITOSE brand artwork featuring cherry blossoms and community silhouettes"
            className="itose-intro__art"
            loading="lazy"
            width={720}
            height={900}
          />
          <div className="prose">
            <p className="itose-intro__badge">90% of profits for charity</p>
            {WHY.part2.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section eyebrow="Packaging" title={BOTTLE_STORIES.title} lead={BOTTLE_STORIES.paragraphs[0]}>
        <div className="feature-list">
          <article>
            <Package width={22} height={22} aria-hidden="true" />
            <h3>Without® materials</h3>
            <p>{BOTTLE_STORIES.paragraphs[1]}</p>
          </article>
          <article>
            <Droplets01 width={22} height={22} aria-hidden="true" />
            <h3>Purpose in the formula—and the form</h3>
            <p>{BOTTLE_STORIES.paragraphs[2]}</p>
          </article>
          <article>
            <Globe01 width={22} height={22} aria-hidden="true" />
            <h3>A cleaner home, a thoughtful future</h3>
            <p>{BOTTLE_STORIES.paragraphs[3]}</p>
          </article>
        </div>
        <div className="prose" style={{ marginTop: '2rem' }}>
          {BOTTLE_STORIES.closing.map((p) => (
            <p key={p} className="prose__emphasis">
              {p}
            </p>
          ))}
        </div>
      </Section>

      <Section eyebrow="Part 3" title={WHY.part3.title}>
        <div className="prose">
          {WHY.part3.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <div className="mantra">
            {WHY.part3.mantra.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <p className="prose__finale">{WHY.part3.finale}</p>
          <div className="inline-actions">
            <Button to="/contact">
              <Building07 width={18} height={18} />
              Partner with us
            </Button>
            <Button to="/model" variant="secondary">
              See the impact model
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
