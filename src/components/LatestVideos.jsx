import { youtube } from '../config';
import { useLatestVideos } from '../hooks/useLatestVideos';

function VideoCard({ video, index }) {
  return (
    <a href={video.link} target="_blank" rel="noreferrer" className="video-card-link">
      <article className="video-card">
        <div className="video-thumb">
          <img src={video.thumbnail} alt="" loading="lazy" />
          <span className="video-index">0{index + 1}</span>
          <span className="video-play" aria-hidden="true">▶</span>
        </div>
        <div className="video-meta">
          <span>{video.publishedAgo}</span>
          <h3>{video.title}</h3>
          <span className="video-watch">Watch video <b aria-hidden="true">↗</b></span>
        </div>
      </article>
    </a>
  );
}

function LoadingCard() {
  return (
    <div className="video-card video-card-loading" aria-hidden="true">
      <div className="video-thumb" />
      <div className="video-meta"><span /><h3 /></div>
    </div>
  );
}

function LatestVideos() {
  const { status, videos } = useLatestVideos(3);

  return (
    <section id="videos" className="section videos-section">
      <div className="section-shell">
        <div className="videos-heading">
          <div>
            <span className="eyebrow eyebrow-red">Fresh from the channel</span>
            <h2>Latest videos</h2>
          </div>
          <a className="text-link text-link-red" href={youtube.url} target="_blank" rel="noreferrer">
            See all {youtube.videoLabel} videos <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="videos-grid" aria-live="polite">
          {status === 'loading'
            ? Array.from({ length: 3 }, (_, index) => <LoadingCard key={index} />)
            : videos.map((video, index) => <VideoCard key={video.id} video={video} index={index} />)}
        </div>
        {status === 'fallback' && (
          <p className="feed-note">Live feed unavailable—showing recent channel highlights.</p>
        )}
      </div>
    </section>
  );
}

export default LatestVideos;
