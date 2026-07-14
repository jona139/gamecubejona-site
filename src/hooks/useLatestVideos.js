import { useEffect, useState } from 'react';
import { youtube } from '../config';

const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${youtube.channelId}`;
const PROXY_URL = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(FEED_URL)}`;

function timeAgo(dateString) {
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(dateString).getTime()) / 1000));
  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];

  for (const [name, secondsInUnit] of units) {
    const count = Math.floor(seconds / secondsInUnit);
    if (count >= 1) return `${count} ${name}${count > 1 ? 's' : ''} ago`;
  }
  return 'Just now';
}

function videoIdFrom(item) {
  const match = item.link?.match(/[?&]v=([^&]+)/);
  return match?.[1] ?? item.guid ?? item.link;
}

function extractThumbnail(item, id) {
  if (item.thumbnail) return item.thumbnail;
  const match = /<img[^>]+src="([^"]+)"/.exec(item.description ?? '');
  return match?.[1] ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function useLatestVideos(count = 3) {
  const [state, setState] = useState({ status: 'loading', videos: [] });

  useEffect(() => {
    const controller = new AbortController();

    fetch(PROXY_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Video feed returned ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
          throw new Error('Video feed was empty');
        }

        const videos = data.items.slice(0, count).map((item) => {
          const id = videoIdFrom(item);
          return {
            id,
            title: item.title,
            link: item.link,
            publishedAgo: timeAgo(item.pubDate),
            thumbnail: extractThumbnail(item, id),
          };
        });
        setState({ status: 'ready', videos });
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setState({ status: 'fallback', videos: youtube.fallbackVideos.slice(0, count) });
        }
      });

    return () => controller.abort();
  }, [count]);

  return state;
}
