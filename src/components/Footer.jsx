import { brand, deckscape, youtube } from '../config';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <img src={brand.avatar} alt="" />
          <div><strong>{brand.name}</strong><span>Cards, content & calculated risk.</span></div>
        </div>
        <div className="footer-links">
          <a href={deckscape.url} target="_blank" rel="noreferrer">Deckscape</a>
          <a href={youtube.url} target="_blank" rel="noreferrer">YouTube</a>
          <a href="#top">Back to top ↑</a>
        </div>
        <p>© {new Date().getFullYear()} GamecubeJona. Old School RuneScape is a trademark of Jagex. This fan project is not affiliated with or endorsed by Jagex.</p>
      </div>
    </footer>
  );
}

export default Footer;
