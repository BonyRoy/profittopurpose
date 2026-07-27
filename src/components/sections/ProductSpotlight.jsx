import { Package, Droplets01, HomeSmile } from '@untitledui/icons';
import Section from '../ui/Section';
import Button from '../ui/Button';
import { ASSETS } from '../../data/content';
import './ProductSpotlight.css';

export default function ProductSpotlight() {
  return (
    <Section
      className="spotlight"
      eyebrow="ITOSE"
      title="Premium floor cleaner. Built for impact."
      lead="ITOSE is the first step in the Profit to Purpose movement—exceptional performance for your home, with purpose built into every bottle."
    >
      <div className="spotlight__grid">
        <figure className="spotlight__figure">
          <img
            src={ASSETS.itose}
            alt="ITOSE premium floor cleaner — 90% of profits for charity"
            className="spotlight__image"
            loading="lazy"
            width={640}
            height={800}
          />
        </figure>

        <div className="spotlight__copy">
          <p className="spotlight__callout">90% of profits for charity</p>
          <ul className="spotlight__points">
            <li>
              <HomeSmile width={20} height={20} aria-hidden="true" />
              <span>Made for the everyday ritual of a clean home.</span>
            </li>
            <li>
              <Droplets01 width={20} height={20} aria-hidden="true" />
              <span>Premium formula people choose for quality—not sympathy.</span>
            </li>
            <li>
              <Package width={20} height={20} aria-hidden="true" />
              <span>Packaging sourced from Without® recycled materials.</span>
            </li>
          </ul>
          <Button to="/itose">Explore ITOSE</Button>
        </div>
      </div>
    </Section>
  );
}
