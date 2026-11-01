import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {AbsoluteFill, Easing} from 'remotion';
import '../fonts';
import {ProgressBar} from '../reel/ProgressBar';
import {colors} from '../theme';
import {BaitScene} from './BaitScene';
import {FollowScene} from './FollowScene';
import {HookScene} from './HookScene';
import {RuleScene} from './RuleScene';
import {TacticScene} from './TacticScene';

// Zamanlama (30 fps): 7 sahne, aralarında 12 karelik 6 geçiş.
// Sahne toplamı 612 kare - 6 x 12 = 540 kare = 18 sn.
// Kesme noktaları: 2.0 / 4.5 / 7.0 / 9.5 / 12.0 / 15.0 sn.
const transition = linearTiming({durationInFrames: 12, easing: Easing.bezier(0.65, 0, 0.35, 1)});

const sceneStyle = {
  backgroundColor: colors.ink,
  justifyContent: 'center',
  alignItems: 'center',
} as const;

export const SosyalMuhendislikReel = () => (
  <AbsoluteFill style={{backgroundColor: colors.ink}}>
    <TransitionSeries name="Sahneler">
      <TransitionSeries.Sequence name="1 · Kanca" durationInFrames={72}>
        <HookScene name="Kanca sahnesi" line1="Hacker şifreni kırmaz." line2="Sana söyletir." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={transition} />
      <TransitionSeries.Sequence name="2 · Yem" durationInFrames={87}>
        <BaitScene
          name="Yem sahnesi"
          sender="Banka Güvenlik"
          message="Hesabınız askıya alındı. 10 dk içinde doğrulayın: bit.ly/hsp-dgr"
          question="Tıklar mıydın?"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-right'})} timing={transition} />
      <TransitionSeries.Sequence name="3 · Aciliyet" durationInFrames={87}>
        <TacticScene
          name="Taktik 1"
          step="1"
          title="Aciliyet"
          quote="“Son 10 dakika, yoksa hesabın kapanır!”"
          lesson="Panik yaptıran her mesaj şüphelidir"
          accent={colors.red}
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={transition} />
      <TransitionSeries.Sequence name="4 · Otorite" durationInFrames={87}>
        <TacticScene
          name="Taktik 2"
          step="2"
          title="Otorite"
          quote="“Merhaba, bankanızın güvenlik biriminden arıyorum.”"
          lesson="Gerçek banka şifreni asla sormaz"
          accent="#FFC542"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={transition} />
      <TransitionSeries.Sequence name="5 · Merak" durationInFrames={87}>
        <TacticScene
          name="Taktik 3"
          step="3"
          title="Merak"
          quote="“Bu videoda sen varsın, bak 👀”"
          lesson="Merak, en eski oltadır"
          accent={colors.cyan}
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />
      <TransitionSeries.Sequence name="6 · Kural" durationInFrames={102}>
        <RuleScene name="Kural sahnesi" label="TEK KURAL" step1="Dur." step2="Doğrula." step3="Sonra tıkla." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={transition} />
      <TransitionSeries.Sequence name="7 · Takip" durationInFrames={90}>
        <FollowScene
          name="Takip sahnesi"
          handle="@osmncnylmz"
          initials="OC"
          pitch="Bir sonraki taktiği kaçırma"
          tagLine="Bunu bilmesi gereken birini etiketle"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <ProgressBar />
  </AbsoluteFill>
);
