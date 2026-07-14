import { brand, youtube } from '../config';

function CreatorSection() {
  return (
    <section id="channel" className="section creator-section">
      <div className="section-shell">
        <div className="creator-banner">
          <img src={brand.banner} alt="GamecubeJona channel banner" />
        </div>

        <div className="creator-profile">
          <img className="creator-avatar" src={brand.avatar} alt="GamecubeJona avatar" />
          <div className="creator-intro">
            <span className="eyebrow eyebrow-red">The creator</span>
            <h2>Old School RuneScape,<br />put under a microscope.</h2>
            <p>{youtube.description}</p>
            <a className="button button-youtube" href={youtube.url} target="_blank" rel="noreferrer">
              <span className="play-glyph" aria-hidden="true">▶</span>
              Visit {youtube.handle}
            </a>
          </div>
          <dl className="creator-stats">
            <div>
              <dt>{youtube.subscriberLabel}</dt>
              <dd>subscribers</dd>
            </div>
            <div>
              <dt>{youtube.viewLabel}</dt>
              <dd>channel views</dd>
            </div>
            <div>
              <dt>{youtube.videoLabel}</dt>
              <dd>videos</dd>
            </div>
          </dl>
        </div>

        <div className="series-grid">
          {youtube.series.map((series, index) => (
            <a className="series-card" href={series.url} target="_blank" rel="noreferrer" key={series.title}>
              <span className="series-number">0{index + 1}</span>
              <div>
                <small>{series.kicker}</small>
                <h3>{series.title}</h3>
                <p>{series.text}</p>
              </div>
              <span className="series-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CreatorSection;
