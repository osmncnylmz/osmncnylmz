import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Fontlar public/fonts klasöründen yüklenir; render sırasında harici ağ gerekmez.
export const fontsLoaded = Promise.all([
  loadFont({family: 'Inter', url: staticFile('fonts/Inter-ExtraBold.otf'), weight: '800'}),
  loadFont({family: 'Inter', url: staticFile('fonts/Inter-Black.otf'), weight: '900'}),
  loadFont({family: 'JetBrains Mono', url: staticFile('fonts/JetBrainsMono-Bold.ttf'), weight: '700'}),
]);
