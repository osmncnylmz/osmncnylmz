# Dikey sosyal medya videoları (Remotion)

Bu repo, kodla üretilen 1080x1920 reel/short videoları için bir [Remotion](https://www.remotion.dev) projesi içerir.

## Komutlar

```bash
npm i                                   # bağımlılıklar
npm run dev                             # Remotion Studio (canlı önizleme + düzenleme)
npx remotion render SqlReel out/test.mp4  # MP4 render
npm run lint                            # eslint + tsc
```

> Chrome indirilemeyen ortamlarda (ör. kısıtlı ağ) render'a
> `--browser-executable=/yol/chrome-headless-shell` ekleyin.

## Yapı

| Dosya | Ne işe yarar |
| --- | --- |
| `src/Root.tsx` | Kompozisyon kaydı: `SqlReel`, 1080x1920, 30 fps, 450 kare (15 sn) |
| `src/reel/SqlReel.tsx` | Sahne sırası, süreleri, geçişler ve **tüm metinler** |
| `src/reel/scenes/*` | Sahne tasarımları (Kanca, Vaat, İpucu, Sonuç) |
| `src/reel/Headline.tsx` | Kelime kelime beliren büyük başlık |
| `src/reel/CodeCard.tsx` | Daktilo efektli kod kartı |
| `src/reel/Glow.tsx` | Kodla üretilen hareketli arka plan |
| `src/theme.ts` | Renkler ve fontlar |
| `public/fonts/` | Inter + JetBrains Mono (OFL) |

## Düzenleme

- **Metin:** `src/reel/SqlReel.tsx` içindeki prop'ları değiştirin (`hook`, `title`, `code`, `caption`...).
  Studio'da sağ paneldeki alanlardan da düzenleyebilirsiniz; değişiklikler koda geri yazılır.
- **Süre:** Her `TransitionSeries.Sequence`'in `durationInFrames` değeri. Toplam süre =
  sahneler toplamı − geçişler (5 × 12 kare). Değiştirirseniz `Root.tsx`'teki `durationInFrames`'i de güncelleyin.
- **Yeni sahne:** Bir `<TransitionSeries.Transition>` + `<TransitionSeries.Sequence>` çifti ekleyin; `TipScene` yeniden kullanılabilir.
- **Renkler:** `src/theme.ts`.

## SosyalMuhendislik (18 sn, Instagram reel)

`src/sosyal/SosyalMuhendislikReel.tsx` — kanca ("Hacker şifreni kırmaz. / Sana söyletir.") → sahte bildirim yemi →
3 taktik (aciliyet, otorite, merak) → "Dur. Doğrula. Sonra tıkla." → takip çağrısı.
Kullanıcı adını `FollowScene`'deki `handle` / `initials` prop'larından değiştirin.

```bash
npx remotion render SosyalMuhendislik out/sosyal-muhendislik.mp4
```

## ParaIzi (30 sn, "Para İz Bırakır · Bölüm 1")

Çizimli, animasyonlu hikâye reel'i. Tüm çizimler SVG olarak kodla üretilir (`src/iz/art/`):

| Dosya | İçerik |
| --- | --- |
| `art/Character.tsx` | Bereli karakter: yürüme döngüsü, göz kırpma, ifadeler (`neutral/worried/strain/shock/smirk/angry`), kol pozları, ter damlası, sırt çantası, arkadan görünüm. Aynı bileşen gişe görevlisi ve analist olarak da kullanılır (`hat="none"`, `glasses`, `tie`, `mustache`). |
| `art/Backgrounds.tsx` | Gece oda, gece sokak (paralaks + neon), gündüz sokak (paralaks), banka gişesi, analist ofisi |
| `art/Props.tsx` | Stilize 200 ₺ banknot, para dolu spor çanta, neon tabela |
| `IllustratedScenes.tsx` | 10 sahne ve metinleri (prop'lar Studio'dan düzenlenebilir) |
| `Caption.tsx` | Kelime kelime beliren, son kelimesi vurgulu altyazı |
| `Hud.tsx` | Üstte sürekli `NAKİT / BANKADA / ŞÜPHE` göstergesi (saniyeye bağlı) |

Metinler `src/iz/ParaIziReel.tsx` içinde. Sahne sürelerini değiştirirseniz `Hud.tsx`'teki saniyeleri de güncelleyin.

```bash
npx remotion render ParaIzi out/para-izi.mp4
```

## ParaIziGun1 (29.5 sn, "Para İz Bırakır · Gün 1")

`src/iz/Gun1Reel.tsx`: serinin ilk günü, tek başına izlenebilir bölüm. Hikâye saat saat ilerler (üstte `GÜN 1 · 08:00`
çipi, `src/iz/DayClock.tsx`): sabah parayı sayar → öğlen galeride araba bakar → parayı bankaya sokmak zorunda →
gişe "nereden geldi?" → MASAK bildirimi → gece: 10 milyon var, harcanan 0 → "Gün 2 yarın: yakalanır mı? EVET / HAYIR".
Aynı çizimli sahneleri (`IllustratedScenes.tsx`) kullanır.

```bash
npx remotion render ParaIziGun1 out/para-izi-gun1.mp4
```
