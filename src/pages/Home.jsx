import Hero from '../components/sections/Hero';
import ImpactCycle from '../components/sections/ImpactCycle';
import ProductSpotlight from '../components/sections/ProductSpotlight';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import AutoPlayVideo from '../components/ui/AutoPlayVideo';
import { ASSETS, MODEL, STORY, WHY } from '../data/content';
import './pages.css';

export default function Home() {
  return (
    <>
      <Hero />

      <Section
        eyebrow="The movement"
        title="More than a business"
        lead={STORY.belief[0]}
        reveal={false}
      >
        <div className="split">
          <div className="split__copy prose">
            <p>{STORY.belief[1]}</p>
            <p>{STORY.belief[2]}</p>
            <div className="mantra" aria-label="Our mantra">
              {STORY.mantra.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
            <Button to="/story" variant="secondary">
              Read our story
            </Button>
          </div>
          <aside className="split__media" aria-hidden="true">
            <div className="home-video">
              <AutoPlayVideo src={ASSETS.videos.purpose} className="home-video__player" />
            </div>
          </aside>
        </div>
      </Section>

      <ImpactCycle cycle={MODEL.cycle} />

      <ProductSpotlight />

      <Section
        className="closing-band"
        eyebrow="The future"
        title={WHY.part3.title}
        lead={WHY.part3.finale}
      >
        <div className="closing-band__actions">
          <Button to="/contact">Join the movement</Button>
          <Button to="/model" variant="secondary">
            How impact works
          </Button>
        </div>
      </Section>
    </>
  );
}
