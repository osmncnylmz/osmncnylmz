import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {AbsoluteFill, Easing} from 'remotion';
import '../fonts';
import {ProgressBar} from '../reel/ProgressBar';
import {HookScene} from '../sosyal/HookScene';
import {colors} from '../theme';
import {BankScene} from './BankScene';
import {BillsScene} from './BillsScene';
import {CardScene} from './CardScene';
import {EndScene} from './EndScene';
import {FlagScene} from './FlagScene';
import {Hud} from './Hud';
import {SplitScene} from './SplitScene';
import {StatusScene} from './StatusScene';

// Zamanlama (30 fps): 10 sahne, aralarında 10 karelik 9 geçiş -> 900 kare = 30 sn.
// Görünen kesmeler: 2.5 / 5 / 8 / 10.5 / 13.5 / 16.5 / 19.5 / 22.5 / 25.5 sn.
// Üstteki HUD (Hud.tsx) bu saniyelere göre değişir; sahne sürelerini değiştirirseniz orayı da güncelleyin.
const t = linearTiming({durationInFrames: 10, easing: Easing.bezier(0.65, 0, 0.35, 1)});

const sceneStyle = {
  backgroundColor: colors.ink,
  justifyContent: 'center',
  alignItems: 'center',
} as const;

export const ParaIziReel = () => (
  <AbsoluteFill style={{backgroundColor: colors.ink}}>
    <TransitionSeries name="Sahneler">
      <TransitionSeries.Sequence name="1 · Kanca" durationInFrames={85}>
        <HookScene name="Kanca" line1="Elinde 10 milyon ₺ nakit var." line2="Ama harcayamazsın." punchSize={100} style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={t} />
      <TransitionSeries.Sequence name="2 · Başlık" durationInFrames={85}>
        <CardScene name="Başlık" label="BÖLÜM 1 · NAKİT" headline="Her lira" highlight="İZ BIRAKIR" sub="" glow={colors.red} style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="3 · Banknotlar" durationInFrames={100}>
        <BillsScene
          name="Ağırlık"
          label="PROBLEM 1 · AĞIRLIK"
          first="En büyük banknot: 200 ₺"
          second="10 milyon ₺ = 50.000 banknot"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="4 · 50 kg" durationInFrames={85}>
        <CardScene
          name="50 kg"
          label="1 BANKNOT ≈ 1 GRAM"
          headline=""
          highlight="≈ 50 KG"
          sub="kâğıt. Kimse fark etmeden taşınmaz."
          glow={colors.lime}
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="5 · Banka" durationInFrames={100}>
        <BankScene
          name="Banka"
          label="PROBLEM 2 · BANKA"
          setup="Bankaya büyük nakit yatırdın."
          sender="GİŞE"
          question="Bu para nereden geldi?"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="6 · Bildirim" durationInFrames={100}>
        <FlagScene
          name="Bildirim"
          setup="Belgen yoksa…"
          stamp="ŞÜPHELİ İŞLEM BİLDİRİMİ"
          sub="Banka bunu MASAK'a bildirir."
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={t} />
      <TransitionSeries.Sequence name="7 · Bölmek" durationInFrames={100}>
        <SplitScene name="Bölmek" question="Peki küçük küçük yatırırsan?" lineLabel="DİKKAT ÇEKME SINIRI" style={sceneStyle} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({direction: 'from-bottom'})} timing={t} />
      <TransitionSeries.Sequence name="8 · Parçalama" durationInFrames={100}>
        <CardScene
          name="Parçalama"
          label="BU KALIBIN BİR ADI VAR"
          headline=""
          highlight="PARÇALAMA"
          size={140}
          sub="Bankaların sistemleri tam olarak bu kalıbı arar."
          glow={colors.red}
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={t} />
      <TransitionSeries.Sequence name="9 · Durum" durationInFrames={100}>
        <StatusScene
          name="Durum"
          label="3. GÜN · DURUMUN"
          cashLabel="DOKUNAMADIĞIN NAKİT"
          bankLabel="BANKADA (İŞARETLİ)"
          spentLabel="Harcanan:"
          style={sceneStyle}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={t} />
      <TransitionSeries.Sequence name="10 · Bölüm 2" durationInFrames={135}>
        <EndScene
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
  </AbsoluteFill>
);
