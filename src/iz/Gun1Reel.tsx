import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {AbsoluteFill, Easing} from 'remotion';
import '../fonts';
import {ProgressBar} from '../reel/ProgressBar';
import {colors} from '../theme';
import {DayClock} from './DayClock';
import {Hud} from './Hud';
import {
  IlluBills,
  IlluEnd,
  IlluHook,
  IlluLift,
  IlluNight,
  IlluShowroom,
  IlluStamp,
  IlluTeller,
  IlluTitle,
  IlluWalk,
} from './IllustratedScenes';

// "Para İz Bırakır · Gün 1": tek bir günün hikâyesi, saat saat.
// Sabah parayı sayar (50 kg) -> öğlen araba almaya çalışır (büyük alımlar kayıt altında) ->
// parayı bankaya sokmak zorunda -> gişe "nereden geldi?" -> MASAK bildirimi -> gece: 10 milyon var, harcanan 0.
// Kapanış: Gün 2 yarın (bölerek yatırmayı deneyecek).
//
// Zamanlama (30 fps): 10 sahne, aralarında 10 karelik 9 geçiş -> 885 kare = 29.5 sn.
// Görünen kesmeler: 2.5 / 5 / 7.5 / 10 / 13 / 16 / 19 / 22 / 25 sn.
const t = linearTiming({durationInFrames: 10, easing: Easing.bezier(0.65, 0, 0.35, 1)});

const sceneStyle = {backgroundColor: colors.ink} as const;

export const Gun1Reel = () => (
  <AbsoluteFill style={{backgroundColor: colors.ink}}>
    <TransitionSeries name="Sahneler">
      <TransitionSeries.Sequence name="1 · Kanca" durationInFrames={85}>
        <IlluHook name="Kanca" line1="10 milyon ₺ çaldın." line2="Ama harcayamazsın." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={t} />
      <TransitionSeries.Sequence name="2 · Gün 1" durationInFrames={85}>
        <IlluTitle name="Gün 1" label="PARA İZ BIRAKIR · GÜN 1" small="Her lira" big="İZ BIRAKIR" style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="3 · Sabah: saymak" durationInFrames={85}>
        <IlluBills name="Saymak" label="" first="Sabah, parayı saydın." second="50.000 banknot." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="4 · 50 kg" durationInFrames={85}>
        <IlluLift name="Çanta" tag="50 KG" caption="Tam 50 kilo. Kimse görmeden taşıyamazsın." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="5 · Öğlen: galeri" durationInFrames={100}>
        <IlluShowroom name="Galeri" label="" caption="Öğlen araba bakmaya gittin. Büyük alımlar kayıt altında." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="6 · Bankaya yürüyüş" durationInFrames={100}>
        <IlluWalk name="Bankaya" caption="Yani önce parayı bankaya sokman lazım." days={false} style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="7 · Gişe" durationInFrames={100}>
        <IlluTeller name="Gişe" label="" who="GİŞE GÖREVLİSİ" question="Bu para nereden geldi?" caption="Gişede tek soru:" style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="8 · MASAK" durationInFrames={100}>
        <IlluStamp
          name="Damga"
          formTitle="ŞÜPHELİ İŞLEM BİLDİRİM FORMU"
          stamp="ŞÜPHELİ İŞLEM MASAK'A BİLDİRİLDİ"
          caption="Kaynağını gösteremedin. Banka MASAK'a bildirdi."
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="9 · Gece" durationInFrames={100}>
        <IlluNight name="Gece" caption="Gece. 10 milyonun var, harcadığın: 0 ₺." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={t} />
      <TransitionSeries.Sequence name="10 · Gün 2 yarın" durationInFrames={135}>
        <IlluEnd
          name="Kapanış"
          kicker="PARA İZ BIRAKIR"
          part="GÜN 2 YARIN"
          tease="Parayı bölerek yatıracak. Yakalanır mı?"
          optionA="EVET"
          optionB="HAYIR"
          cta="Tahminini yorumlara yaz."
          follow="Takip et, kaçırma →"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Hud suspicion={[[19.6, 40]]} hideAt={24.8} />
    <DayClock
      day="GÜN 1"
      schedule={[
        [5, '08:00'],
        [10, '12:30'],
        [13, '13:40'],
        [16, '14:05'],
        [19, '14:10'],
        [22, '23:45'],
        [25, ''],
      ]}
    />
    <ProgressBar />
  </AbsoluteFill>
);
