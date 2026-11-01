import {Composition, Folder} from 'remotion';
import {SqlReel} from './reel/SqlReel';
import {SosyalMuhendislikReel} from './sosyal/SosyalMuhendislikReel';
import {Gun1Reel} from './iz/Gun1Reel';
import {ParaIziReel} from './iz/ParaIziReel';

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
      <Composition
        id="SosyalMuhendislik"
        component={SosyalMuhendislikReel}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ParaIzi"
        component={ParaIziReel}
        durationInFrames={975}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ParaIziGun1"
        component={Gun1Reel}
        durationInFrames={885}
        fps={30}
        width={1080}
        height={1920}
      />
    </Folder>
  );
};
