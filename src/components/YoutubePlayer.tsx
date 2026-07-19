import { JSX } from 'react';
import ReactPlayer from 'react-player';

type Props = {
  url: string;
};

export default function YoutubePlayer({ url }: Props): JSX.Element {
  return (
    <div style={{ position: 'relative', paddingTop: '56.25%' }} className="rounded-3 overflow-hidden border shadow-sm">
      <ReactPlayer
        src={url}
        controls
        width="100%"
        height="100%"
        style={{ position: 'absolute', top: 0, left: 0 }}
      />
    </div>
  );
}
