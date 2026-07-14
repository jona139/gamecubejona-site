import Header from './components/Header';
import Hero from './components/Hero';
import DeckscapeSection from './components/DeckscapeSection';
import CreatorSection from './components/CreatorSection';
import LatestVideos from './components/LatestVideos';
import Connect from './components/Connect';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <DeckscapeSection />
        <CreatorSection />
        <LatestVideos />
        <Connect />
      </main>
      <Footer />
    </>
  );
}

export default App;
