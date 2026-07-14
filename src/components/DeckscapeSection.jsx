import { deckscape } from '../config';

function DeckCard({ className, name, meta, power }) {
  return (
    <div className={`demo-card ${className}`} aria-hidden="true">
      <span className="demo-card-cost">{power}</span>
      <div className="demo-card-art">
        <span />
      </div>
      <strong>{name}</strong>
      <small>{meta}</small>
    </div>
  );
}

function DeckscapeSection() {
  return (
    <section id="deckscape" className="section deckscape-section">
      <div className="section-shell">
        <div className="section-heading deckscape-heading">
          <div>
            <span className="eyebrow">{deckscape.eyebrow}</span>
            <h2>{deckscape.title}</h2>
          </div>
          <div className="section-heading-copy">
            <p>{deckscape.description}</p>
            <a className="text-link" href={deckscape.url} target="_blank" rel="noreferrer">
              Enter Deckscape <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="deckscape-showcase">
          <div className="card-stage" aria-label="A stylised stack of Deckscape cards">
            <div className="stage-orbit stage-orbit-one" />
            <div className="stage-orbit stage-orbit-two" />
            <DeckCard className="demo-card-one" name="Wise Old Man" meta="Misthalin · Unit" power="10" />
            <DeckCard className="demo-card-two" name="The Hueycoatl" meta="Varlamore · Creature" power="14" />
            <DeckCard className="demo-card-three" name="King Narnode" meta="Kandarin · Unit" power="12" />
          </div>

          <div className="deckscape-facts">
            <span className="fact-label">Deck rules</span>
            {deckscape.facts.map(([value, label]) => (
              <div className="fact-row" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
            <p>One region per deck, with Universal cards welcome everywhere.</p>
          </div>
        </div>

        <div className="steps-grid">
          {deckscape.steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DeckscapeSection;
