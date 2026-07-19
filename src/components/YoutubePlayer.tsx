import { JSX } from 'react';
import { extractYoutubeVideoId } from '../utils/youtube';

type Props = {
  url: string;
};

export default function YoutubePlayer({ url }: Props): JSX.Element | null {
  const videoId = extractYoutubeVideoId(url);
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
