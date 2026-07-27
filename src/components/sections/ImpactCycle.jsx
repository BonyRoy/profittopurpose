import { HeartHand, RefreshCcw01, ShieldTick, TrendUp01, Users01 } from '@untitledui/icons';
import Section from '../ui/Section';
import Button from '../ui/Button';
import './ImpactCycle.css';

const ICONS = [HeartHand, TrendUp01, RefreshCcw01, Users01, ShieldTick];

export default function ImpactCycle({ cycle }) {
  return (
    <Section
      eyebrow="The cycle"
      title="A powerful loop of quality and impact"
      lead="Customers choose quality → the business grows → more resources for impact → society benefits → more people join the movement."
    >
      <ol className="cycle">
        {cycle.map((item, index) => {
          const Icon = ICONS[index % ICONS.length];
          return (
            <li key={item} className="cycle__item" style={{ '--delay': `${index * 80}ms` }}>
              <span className="cycle__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <Icon width={22} height={22} className="cycle__icon" aria-hidden="true" />
              <p>{item}</p>
            </li>
          );
        })}
      </ol>
      <div className="cycle__cta">
        <Button to="/model">See the full model</Button>
      </div>
    </Section>
  );
}
