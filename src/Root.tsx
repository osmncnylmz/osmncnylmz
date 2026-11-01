import {Composition, Folder} from 'remotion';
import {SqlReel} from './reel/SqlReel';

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Reels">
      <Composition
        id="SqlReel"
        component={SqlReel}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
