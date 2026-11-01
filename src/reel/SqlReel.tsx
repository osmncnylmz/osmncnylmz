import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {AbsoluteFill, Easing} from 'remotion';
import '../fonts';
import {colors} from '../theme';
import {ProgressBar} from './ProgressBar';
import {HookScene} from './scenes/HookScene';
import {PromiseScene} from './scenes/PromiseScene';
import {ResultScene} from './scenes/ResultScene';
import {TipScene} from './scenes/TipScene';

// Zamanlama (30 fps): 6 sahne, aralarında 12 karelik 5 geçiş.
// Sahne toplamı 510 kare - 5 x 12 geçiş = 450 kare = 15 sn.
// Kesme noktaları: 2.0 sn, 4.5 sn, 7.0 sn, 9.5 sn, 12.0 sn.
const transition = linearTiming({durationInFrames: 12, easing: Easing.bezier(0.65, 0, 0.35, 1)});

const sceneStyle = {
  backgroundColor: colors.ink,
  justifyContent: 'center',
  alignItems: 'center',
} as const;

export const SqlReel = () => (
  <AbsoluteFill style={{backgroundColor: colors.ink}}>
    <TransitionSeries name="Sahneler">
      <TransitionSeries.Sequence name="1 · Kanca" durationInFrames={72}>
        <HookScene
          name="Kanca sahnesi"
          label="POSTGRES İPUCU"
          hook="Sorgun hâlâ bu kadar mı sürüyor?"
          seconds={8.2}
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={transition} />
      <TransitionSeries.Sequence name="2 · Vaat" durationInFrames={87}>
        <PromiseScene
          name="Vaat sahnesi"
          intro="3 adımda"
          big="200×"
          outro="daha hızlı"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-right'})} timing={transition} />
      <TransitionSeries.Sequence name="3 · İndeks" durationInFrames={87}>
        <TipScene
          name="İpucu 1"
          step="1"
          title="İndeks ekle"
          code="CREATE INDEX ON orders (user_id);"
          caption="Seq Scan → Index Scan"
          accent={colors.lime}
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={transition} />
      <TransitionSeries.Sequence name="4 · SELECT *" durationInFrames={87}>
        <TipScene
          name="İpucu 2"
          step="2"
          title="SELECT * yazma"
          code="SELECT id, total FROM orders;"
          caption="Sadece gereken sütunlar"
          accent={colors.cyan}
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={transition} />
      <TransitionSeries.Sequence name="5 · Ölç" durationInFrames={87}>
        <TipScene
          name="İpucu 3"
          step="3"
          title="Önce ölç"
          code="EXPLAIN ANALYZE SELECT ...;"
          caption="Tahmin etme, planı oku"
          accent={colors.lavender}
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={transition} />
      <TransitionSeries.Sequence name="6 · Sonuç" durationInFrames={90}>
        <ResultScene
          name="Sonuç sahnesi"
          before="8.2 s"
          after="0.04 s"
          cta="Kaydet, lazım olacak"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <ProgressBar />
  </AbsoluteFill>
);
