import {interpolate, Interactive, useCurrentFrame} from 'remotion';
import {Glow} from '../reel/Glow';
import {Headline} from '../reel/Headline';
import {colors, fonts} from '../theme';
import {clamp, out, pop} from './anim';

type Props = {
  readonly label: string;
  readonly setup: string;
  readonly sender: string;
  readonly question: string;
};

// Problem 2: banka gişesinden gelen tek soru.
const Bubble = ({sender, children}: {readonly sender: string; readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        alignSelf: 'stretch',
        background: colors.white,
        borderRadius: '56px 56px 56px 14px',
        padding: '40px 50px',
        boxShadow: '0 40px 90px rgba(0,0,0,0.5)',
        transformOrigin: 'bottom left',
        opacity: interpolate(frame, [22, 26], [0, 1], clamp),
        scale: interpolate(frame, [22, 34], [0.5, 1], pop),
      }}
    >
      <div style={{fontFamily: fonts.mono, fontWeight: 700, fontSize: 34, letterSpacing: '0.1em', color: '#6B7280'}}>{sender}</div>
      <div style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 100, lineHeight: 1.05, color: colors.ink, marginTop: 10}}>
        {children}
      </div>
    </div>
  );
};

const BankSceneInner = ({label, setup, sender, question}: Props) => {
  return (
    <>
      <Glow from={colors.cyan} to={colors.violet} />
      <div style={{display: 'flex', flexDirection: 'column', gap: 60, padding: '0 90px', width: '100%'}}>
        <Label>{label}</Label>
        <Headline name="Kurulum" style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 96, color: colors.white}}>
          {setup}
        </Headline>
        <Bubble sender={sender}>{question}</Bubble>
      </div>
    </>
  );
};

const Label = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        alignSelf: 'flex-start',
        fontFamily: fonts.mono,
        fontWeight: 700,
        fontSize: 38,
        letterSpacing: '0.14em',
        color: colors.ink,
        background: colors.cyan,
        padding: '10px 24px',
        borderRadius: 14,
        translate: interpolate(frame, [0, 10], ['-200px 0px', '0px 0px'], out),
      }}
    >
      {children}
    </div>
  );
};

export const BankScene = Interactive.create({
  Component: BankSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    label: {type: 'string', default: '', description: 'Etiket'},
    setup: {type: 'string', default: '', description: 'Kurulum cümlesi'},
    sender: {type: 'string', default: '', description: 'Konuşan'},
    question: {type: 'string', default: '', description: 'Soru'},
  },
});
