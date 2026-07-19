import { JSX } from 'react';

type Props = {
  url: string;
};

function extractVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'youtu.be') {
      return parsed.pathname.slice(1) || null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname === '/watch') {
        return parsed.searchParams.get('v');
      }
      if (parsed.pathname.startsWith('/embed/')) {
        return parsed.pathname.split('/embed/')[1] || null;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export default function YoutubePlayer({ url }: Props): JSX.Element | null {
  const videoId = extractVideoId(url);
  if (!videoId) {
    return null;
  }

  return (
    <div style={{ position: 'relative', paddingTop: '56.25%' }} className="rounded-3 overflow-hidden border shadow-sm">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
      />
    </div>
  );
}
