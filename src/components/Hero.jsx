import { brand, deckscape, youtube } from '../config';

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" />
      <div className="hero-grid section-shell">
        <div className="hero-copy">
          <span className="eyebrow">Old School RuneScape · cards · probability</span>
          <h1>Play the odds.<br /><em>Tell the story.</em></h1>
          <p>
            The home of <strong>Deckscape</strong> and <strong>GamecubeJona</strong>—an OSRS card battler,
            mathematical deep dives, and an Ironman account where every drop changes the rules.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={deckscape.url} target="_blank" rel="noreferrer">
              Play Deckscape <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href={youtube.url} target="_blank" rel="noreferrer">
              Watch the channel <span aria-hidden="true">▶</span>
            </a>
          </div>
          <div className="hero-note">
            <span className="status-dot" />
            Deckscape is live in the browser
          </div>
        </div>

        <div className="hero-visual" aria-label="GamecubeJona creator profile">
          <div className="probability-ring probability-ring-large" />
          <div className="probability-ring probability-ring-small" />
          <div className="hero-portrait-card">
            <img src={brand.avatar} alt="GamecubeJona's Old School RuneScape-style avatar" />
            <div className="portrait-caption">
              <span>Creator / developer</span>
              <strong>{brand.name}</strong>
              <small>{brand.creator}</small>
            </div>
          </div>
          <div className="floating-stat floating-stat-top">
            <span>Channel</span>
            <strong>{youtube.subscriberLabel}</strong>
            <small>subscribers</small>
          </div>
          <div className="floating-stat floating-stat-bottom">
            <span>Fifty-Fifty</span>
            <strong>50%</strong>
            <small>then it is locked</small>
          </div>
        </div>
      </div>
      <div className="hero-marquee" aria-hidden="true">
        <div>
          <span>DECK BUILDING</span><i>✦</i><span>DROP-RATE MATHS</span><i>✦</i><span>FIFTY-FIFTY IRONMAN</span><i>✦</i><span>RUNELITE DEVELOPMENT</span><i>✦</i><span>DECK BUILDING</span><i>✦</i><span>DROP-RATE MATHS</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
