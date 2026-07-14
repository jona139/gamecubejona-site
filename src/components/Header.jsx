import { brand, deckscape, youtube } from '../config';

function Header() {
  return (
    <header className="site-header">
      <div className="header-shell">
        <a className="brand" href="#top" aria-label="GamecubeJona home">
          <img src={brand.avatar} alt="" />
          <span>{brand.name}</span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#deckscape">Deckscape</a>
          <a href="#channel">Channel</a>
          <a href="#videos">Videos</a>
          <a href="#connect">Connect</a>
        </nav>

        <div className="header-actions">
          <a href={youtube.url} target="_blank" rel="noreferrer" aria-label="Open GamecubeJona on YouTube">
            YouTube
          </a>
          <a className="header-play" href={deckscape.url} target="_blank" rel="noreferrer">
            Play Deckscape <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
