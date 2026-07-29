import { CheckCircle, Coins01, Target04 } from '@untitledui/icons';
import Section from '../components/ui/Section';
import AutoPlayVideo from '../components/ui/AutoPlayVideo';
import { ASSETS, MODEL } from '../data/content';
import './pages.css';

const STEP_ICONS = [CheckCircle, Coins01, Target04];

export default function Model() {
  return (
    <div className="page-shell">
      <header className="page-hero container">
        <p className="eyebrow">Execution</p>
        <h1>{MODEL.title}</h1>
        <p className="lead">{MODEL.intro[1]}</p>
      </header>

      <Section tight>
        <div className="prose">
          {MODEL.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section eyebrow="How it works" title="Three commitments that guide us">
        <ol className="steps">
          {MODEL.steps.map((step, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <li key={step.id} className="steps__item">
                <div className="steps__icon" aria-hidden="true">
                  <Icon width={22} height={22} />
                </div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <div className="container model-video">
        <AutoPlayVideo src={ASSETS.videos.impact} className="model-video__player" />
      </div>

      <Section eyebrow="The cycle" title="Quality becomes impact">
        <ol className="flow">
          {MODEL.cycle.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="prose prose--wide">
          {MODEL.goal.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {MODEL.measure.map((p) => (
            <p key={p} className="prose__finale">
              {p}
            </p>
          ))}
        </div>
      </Section>
    </div>
  );
}
