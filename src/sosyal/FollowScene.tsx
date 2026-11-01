import {Easing, interpolate, Interactive, useCurrentFrame} from 'remotion';
import {Glow} from '../reel/Glow';
import {Headline} from '../reel/Headline';
import {colors, fonts} from '../theme';

type Props = {
  readonly handle: string;
  readonly initials: string;
  readonly pitch: string;
  readonly tagLine: string;
};

// Kapanış: takip çağrısı. Profil kartı + "Takip Et" butonuna parmak dokunuşu.
const TAP = 34; // dokunuş karesi

const FollowCard = ({handle, initials}: {readonly handle: string; readonly initials: string}) => {
  const frame = useCurrentFrame();
  const followed = frame >= TAP;
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 36,
        background: 'rgba(5,8,18,0.8)',
        border: '3px solid rgba(255,255,255,0.12)',
        borderRadius: 56,
        padding: '60px 50px',
        boxShadow: '0 40px 90px rgba(0,0,0,0.5)',
        scale: interpolate(frame, [0, 12], [0.85, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.34, 1.56, 0.64, 1),
        }),
        opacity: interpolate(frame, [0, 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      }}
    >
      {/* Kodla üretilen avatar: degrade halka + baş harfler */}
      <div
        style={{
          width: 230,
          height: 230,
          borderRadius: '50%',
          padding: 10,
          background: `conic-gradient(from ${frame * 4}deg, ${colors.lime}, ${colors.cyan}, ${colors.violet}, ${colors.red}, ${colors.lime})`,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: colors.inkSoft,
            border: `8px solid ${colors.ink}`,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: fonts.display,
            fontWeight: 900,
            fontSize: 96,
            color: colors.white,
          }}
        >
          {initials}
        </div>
      </div>
      <div style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 72, color: colors.white}}>{handle}</div>
      <div style={{position: 'relative'}}>
        <div
          style={{
            fontFamily: fonts.display,
            fontWeight: 900,
            fontSize: 70,
            padding: '28px 90px',
            borderRadius: 999,
            color: followed ? colors.white : colors.ink,
            background: followed ? 'transparent' : colors.lime,
            border: `5px solid ${followed ? 'rgba(255,255,255,0.5)' : colors.lime}`,
            scale: interpolate(frame, [TAP - 3, TAP, TAP + 8], [1, 0.9, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {followed ? 'Takip ediliyor ✓' : 'Takip Et'}
        </div>
        {/* Parmak dokunuşu: daire yaklaşır, dokunur, halka yayılır */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 120,
            height: 120,
            marginLeft: -60,
            marginTop: -60,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.85)',
            translate: interpolate(frame, [14, TAP], ['260px 320px', '60px 20px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            scale: interpolate(frame, [TAP - 2, TAP, TAP + 4], [1, 0.75, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            opacity: interpolate(frame, [14, 20, TAP + 6, TAP + 14], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 120,
            height: 120,
            marginLeft: 0,
            marginTop: -40,
            borderRadius: '50%',
            border: `6px solid ${colors.lime}`,
            scale: interpolate(frame, [TAP, TAP + 14], [0.5, 3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            opacity: interpolate(frame, [TAP, TAP + 14], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        />
      </div>
    </div>
  );
};

const TagLine = ({children}: {readonly children: string}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 800,
        fontSize: 54,
        color: colors.muted,
        textAlign: 'center',
        opacity: interpolate(frame, [TAP + 10, TAP + 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
      }}
    >
      {children}
    </div>
  );
};

const FollowSceneInner = ({handle, initials, pitch, tagLine}: Props) => (
  <>
    <Glow from={colors.violet} to={colors.lime} />
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 60, padding: '0 90px', width: '100%'}}>
      <Headline
        name="Takip çağrısı"
        style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 104, color: colors.white, textAlign: 'center'}}
      >
        {pitch}
      </Headline>
      <FollowCard handle={handle} initials={initials} />
      <TagLine>{tagLine}</TagLine>
    </div>
  </>
);

export const FollowScene = Interactive.create({
  Component: FollowSceneInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    handle: {type: 'string', default: '', description: 'Instagram kullanıcı adı'},
    initials: {type: 'string', default: '', description: 'Avatar baş harfleri'},
    pitch: {type: 'string', default: '', description: 'Takip çağrısı'},
    tagLine: {type: 'string', default: '', description: 'Etiketleme çağrısı'},
  },
});
