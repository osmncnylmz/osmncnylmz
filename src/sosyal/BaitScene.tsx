import {Easing, interpolate, Interactive, useCurrentFrame} from 'remotion';
import {Glow} from '../reel/Glow';
import {Headline} from '../reel/Headline';
import {colors, fonts} from '../theme';

type Props = {
  readonly sender: string;
  readonly message: string;
  readonly question: string;
};

// 2–4.5 sn: Yem. Telefona düşen sahte bir bildirim, altında izleyiciye doğrudan soru.
const Notification = ({sender, message}: {readonly sender: string; readonly message: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        gap: 30,
        alignItems: 'flex-start',
        background: 'rgba(245,247,255,0.94)',
        borderRadius: 48,
        padding: '36px 40px',
        boxShadow: '0 40px 90px rgba(0,0,0,0.5)',
        translate: interpolate(frame, [0, 14], ['0px -500px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.3, 0.64, 1),
        }),
        // Bildirim gelince kısa bir titreşim.
        rotate: `${Math.sin(frame * 3) * interpolate(frame, [14, 30], [2.5, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}deg`,
      }}
    >
      <div
        style={{
          width: 110,
          height: 110,
          flexShrink: 0,
          borderRadius: 28,
          background: colors.red,
          color: colors.white,
          fontFamily: fonts.display,
          fontWeight: 900,
          fontSize: 76,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        !
      </div>
      <div style={{flex: 1}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: fonts.display, fontWeight: 900, fontSize: 46, color: colors.ink}}>
          <span>{sender}</span>
          <span style={{fontWeight: 800, color: '#6B7280', fontSize: 38}}>şimdi</span>
        </div>
        <div style={{fontFamily: fonts.display, fontWeight: 800, fontSize: 48, lineHeight: 1.25, color: '#1F2937', marginTop: 10}}>
          {message}
        </div>
      </div>
    </div>
  );
};

const BaitSceneInner = ({sender, message, question}: Props) => (
  <>
    <Glow from={colors.red} to={colors.cyan} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 90, padding: '0 80px', width: '100%'}}>
      <Notification sender={sender} message={message} />
      <Headline
        name="Soru"
        delay={0.6}
        style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 130, color: colors.white, textAlign: 'center'}}
      >
        {question}
      </Headline>
    </div>
  </>
);

export const BaitScene = Interactive.create({
  Component: BaitSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    sender: {type: 'string', default: '', description: 'Bildirim gönderen'},
    message: {type: 'string', default: '', description: 'Bildirim metni'},
    question: {type: 'string', default: '', description: 'İzleyiciye soru'},
  },
});
