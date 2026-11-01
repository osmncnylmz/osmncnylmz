import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {Audio} from '@remotion/media';
import {AbsoluteFill, Easing, staticFile, Track} from 'remotion';
import '../fonts';
import {ProgressBar} from '../reel/ProgressBar';
import {colors} from '../theme';
import {Hud} from './Hud';
import {IlluAnalyst, IlluBills, IlluEnd, IlluHook, IlluLift, IlluNight, IlluStamp, IlluTeller, IlluTitle, IlluWalk} from './IllustratedScenes';

// Zamanlama (30 fps): 10 sahne, aralarında 10 karelik 9 geçiş -> 900 kare = 30 sn.
// Görünen kesmeler: 2.5 / 5 / 8 / 10.5 / 13.5 / 16.5 / 19.5 / 22.5 / 25.5 sn.
// Üstteki HUD (Hud.tsx) bu saniyelere göre değişir; sahne sürelerini değiştirirseniz orayı da güncelleyin.
// Tüm çizimler src/iz/art altında SVG olarak kodla üretilir.
const t = linearTiming({durationInFrames: 10, easing: Easing.bezier(0.65, 0, 0.35, 1)});

const sceneStyle = {backgroundColor: colors.ink} as const;

// Seslendirme: tek bir ElevenLabs kaydı (public/audio/para-izi/vo-full.mp3), sessizlik noktalarından
// sahne başlarına bölünmüş. trimBefore = kayıttaki başlangıç karesi, from = videodaki başlangıç karesi.
const vo = staticFile('audio/para-izi/vo-full.mp3');

const Voiceover = () => (
  <Track name="Seslendirme">
    <Audio name="1 · Kanca" src={vo} from={0} trimBefore={0} durationInFrames={76} />
    <Audio name="2 · İz bırakır" src={vo} from={76} trimBefore={86} durationInFrames={60} />
    <Audio name="3 · Banknot" src={vo} from={150} trimBefore={156} durationInFrames={103} />
    <Audio name="4 · 50 kilo" src={vo} from={253} trimBefore={268} durationInFrames={48} />
    <Audio name="5 · Banka" src={vo} from={315} trimBefore={328} durationInFrames={66} />
    <Audio name="6 · MASAK" src={vo} from={405} trimBefore={402} durationInFrames={70} />
    <Audio name="7 · Azar azar" src={vo} from={495} trimBefore={481} durationInFrames={66} />
    <Audio name="8 · Parçalama" src={vo} from={585} trimBefore={553} durationInFrames={84} />
    <Audio name="9 · 3. gün" src={vo} from={669} trimBefore={648} durationInFrames={99} />
    <Audio name="10 · Bölüm 2" src={vo} from={768} trimBefore={759} durationInFrames={132} />
  </Track>
);

export const ParaIziReel = () => (
  <AbsoluteFill style={{backgroundColor: colors.ink}}>
    <TransitionSeries name="Sahneler">
      <TransitionSeries.Sequence name="1 · Kanca" durationInFrames={85}>
        <IlluHook name="Kanca" line1="Elinde 10 milyon ₺ nakit var." line2="Ama harcayamazsın." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={t} />
      <TransitionSeries.Sequence name="2 · Başlık" durationInFrames={85}>
        <IlluTitle name="Başlık" label="BÖLÜM 1 · NAKİT" small="Her lira" big="İZ BIRAKIR" style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="3 · Banknotlar" durationInFrames={100}>
        <IlluBills
          name="Banknotlar"
          label="PROBLEM 1 · AĞIRLIK"
          first="En büyük banknot: 200 ₺"
          second="10 milyon ₺ = 50.000 banknot"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="4 · 50 kg" durationInFrames={85}>
        <IlluLift name="Çanta" tag="50 KG" caption="Tam 50 kilo kâğıt." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="5 · Gişe" durationInFrames={100}>
        <IlluTeller
          name="Gişe"
          label="PROBLEM 2 · BANKA"
          who="GİŞE GÖREVLİSİ"
          question="Bu para nereden geldi?"
          caption="Bankaya gittin."
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="6 · Damga" durationInFrames={100}>
        <IlluStamp
          name="Damga"
          formTitle="ŞÜPHELİ İŞLEM BİLDİRİM FORMU"
          stamp="ŞÜPHELİ İŞLEM MASAK'A BİLDİRİLDİ"
          caption="Belgen yoksa banka MASAK'a bildirir."
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="7 · Yürüyüş" durationInFrames={100}>
        <IlluWalk name="Her gün" caption="Peki her gün azar azar yatırırsan?" style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-bottom'})} timing={t} />
      <TransitionSeries.Sequence name="8 · Analist" durationInFrames={100}>
        <IlluAnalyst name="Analist" label="PARÇALAMA" caption="Bunun adı parçalama. Sistemler tam bunu arar." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="9 · Gece" durationInFrames={100}>
        <IlluNight name="Gece" caption="3. gün. Elinde servet var. Harcadığın: 0 ₺." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={t} />
      <TransitionSeries.Sequence name="10 · Bölüm 2" durationInFrames={135}>
        <IlluEnd
          name="Kapanış"
          kicker="PARA İZ BIRAKIR"
          part="BÖLÜM 2 YARIN"
          tease="Harcamaya kalkarsan ne olur?"
          optionA="SAKLA"
          optionB="HARCA"
          cta="Yorumlara yaz, Bölüm 2'yi çoğunluk belirlesin."
          follow="Takip et, kaçırma →"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Hud />
    <ProgressBar />
    <Voiceover />
  </AbsoluteFill>
);
