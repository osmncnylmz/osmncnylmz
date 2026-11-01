import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {AbsoluteFill, Easing} from 'remotion';
import '../fonts';
import {ProgressBar} from '../reel/ProgressBar';
import {colors} from '../theme';
import {Hud} from './Hud';
import {
  IlluAnalyst,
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

// Hikâye (neden-sonuç zinciri):
// çaldın -> harcayamazsın, çünkü iz bırakır -> taşıyamazsın bile -> büyük alımlar kayıt altında,
// parayı bankaya sokman gerek -> banka kaynağını sorar -> gösteremeyince MASAK'a bildirir ->
// bölerek yatırırsın -> "parçalama" diye yakalanırsın -> 3. gün: 10 milyon var, harcanan 0 -> Bölüm 2.
//
// Zamanlama (30 fps): 11 sahne, aralarında 10 karelik 10 geçiş -> 975 kare = 32.5 sn.
// Görünen kesmeler: 2.5 / 5 / 7.5 / 10 / 13 / 16 / 19 / 22 / 25 / 28 sn.
// Üstteki HUD (Hud.tsx) bu saniyelere göre değişir; sahne sürelerini değiştirirseniz orayı da güncelleyin.
// Tüm çizimler src/iz/art altında SVG olarak kodla üretilir.
const t = linearTiming({durationInFrames: 10, easing: Easing.bezier(0.65, 0, 0.35, 1)});

const sceneStyle = {backgroundColor: colors.ink} as const;

export const ParaIziReel = () => (
  <AbsoluteFill style={{backgroundColor: colors.ink}}>
    <TransitionSeries name="Sahneler">
      <TransitionSeries.Sequence name="1 · Kanca" durationInFrames={85}>
        <IlluHook name="Kanca" line1="10 milyon ₺ çaldın." line2="Ama harcayamazsın." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={t} />
      <TransitionSeries.Sequence name="2 · Neden" durationInFrames={85}>
        <IlluTitle name="Neden" label="BÖLÜM 1 · NEDEN?" small="Her lira" big="İZ BIRAKIR" style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="3 · Banknotlar" durationInFrames={85}>
        <IlluBills
          name="Banknotlar"
          label="PROBLEM 1 · TAŞIMAK"
          first="Önce taşıman lazım."
          second="10 milyon ₺ = 50.000 banknot"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="4 · 50 kg" durationInFrames={85}>
        <IlluLift name="Çanta" tag="50 KG" caption="Tam 50 kilo. Kimse görmeden taşıyamazsın." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="5 · Galeri" durationInFrames={100}>
        <IlluShowroom
          name="Galeri"
          label="PROBLEM 2 · HARCAMAK"
          caption="Ev, araba almak mı? Büyük alımlar kayıt altına girer."
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="6 · Gişe" durationInFrames={100}>
        <IlluTeller
          name="Gişe"
          label="PROBLEM 3 · BANKA"
          who="GİŞE GÖREVLİSİ"
          question="Bu para nereden geldi?"
          caption="Parayı bankaya yatırmaya gittin."
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="7 · Damga" durationInFrames={100}>
        <IlluStamp
          name="Damga"
          formTitle="ŞÜPHELİ İŞLEM BİLDİRİM FORMU"
          stamp="ŞÜPHELİ İŞLEM MASAK'A BİLDİRİLDİ"
          caption="Kaynağını gösteremedin. Banka MASAK'a bildirdi."
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="8 · Azar azar" durationInFrames={100}>
        <IlluWalk name="Her gün" caption="Peki her gün azar azar yatırırsan?" style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-bottom'})} timing={t} />
      <TransitionSeries.Sequence name="9 · Parçalama" durationInFrames={100}>
        <IlluAnalyst name="Analist" label="PARÇALAMA" caption="Bunun adı parçalama. Sistemler tam bunu arar." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="10 · 3. gün" durationInFrames={100}>
        <IlluNight name="Gece" caption="3. gün. 10 milyonun var, harcadığın: 0 ₺." style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={t} />
      <TransitionSeries.Sequence name="11 · Bölüm 2" durationInFrames={135}>
        <IlluEnd
          name="Kapanış"
          kicker="PARA İZ BIRAKIR"
          part="BÖLÜM 2 YARIN"
          tease="Saklarsan ne olur, harcarsan ne olur?"
          optionA="SAKLA"
          optionB="HARCA"
          cta="Yorumlara yaz, Bölüm 2'yi çoğunluk belirlesin."
          follow="Takip et, kaçırma →"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Hud deposit={[19.5, 21.5, 60000]} suspicion={[[16.6, 40], [22.8, 75]]} hideAt={27.8} />
    <ProgressBar />
  </AbsoluteFill>
);
