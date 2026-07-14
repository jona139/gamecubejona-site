import { socials } from '../config';

function Connect() {
  return (
    <section id="connect" className="section connect-section">
      <div className="section-shell connect-shell">
        <div>
          <span className="eyebrow">The party is forming</span>
          <h2>Join the community.</h2>
          <p>Talk Deckscape, follow the next upload, or catch a stream when the odds line up.</p>
        </div>
        <div className="social-grid">
          {socials.map((social) => (
            <a href={social.url} target="_blank" rel="noreferrer" key={social.name}>
              <span className="social-glyph" aria-hidden="true">{social.glyph}</span>
              <span><small>{social.name}</small><strong>{social.label}</strong></span>
              <b aria-hidden="true">↗</b>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Connect;
