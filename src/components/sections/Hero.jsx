import Button from '../ui/Button';
import AutoPlayVideo from '../ui/AutoPlayVideo';
import { ASSETS } from '../../data/content';
import { ArrowNarrowRight } from '@untitledui/icons';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-label="Profit To Purpose">
      <div className="hero__media" aria-hidden="true">
        <div className="hero__video-wrap">
          <AutoPlayVideo src={ASSETS.videos.hero} className="hero__video" />
        </div>
        <div className="hero__veil" />
      </div>

      <div className="container hero__content">
        <img
          src={ASSETS.logo}
          alt=""
          className="hero__mark"
          width={96}
          height={96}
        />
        <h1 className="hero__brand brand-split">
          <span className="profit">Profit</span>{' '}
          <span className="purpose">To Purpose</span>
        </h1>
        <p className="hero__line">
          When purpose leads, every everyday purchase can create lasting impact.
        </p>
        <div className="hero__actions">
          <Button to="/story">
            Discover the story
            <ArrowNarrowRight width={18} height={18} />
          </Button>
          <Button to="/itose" variant="secondary">
            Meet ITOSE
          </Button>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
