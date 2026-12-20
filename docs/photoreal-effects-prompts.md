# Photoreal weather effects — generation brief and prompts

These assets are the photorealistic counterpart of the CSS weather effects used by the
`Realista` header. They will live in `icons/photoreal/effects/` and replace the CSS clouds,
lightning bolt, rain and fog for `icon_pack: photoreal_header` / `photoreal`; the current CSS
effects stay as fallback.

They must match the look of the existing photoreal icon pack: same cloud material, lighting
from the upper left, cool blue-gray shadows, neutral color grade and level of realism. Use the
existing 1024×1024 masters as style references when generating them in Gemini:

- `C:\visualstudio\photoreal-icons\cloudy.png` — white cloud material and light
- `C:\visualstudio\photoreal-icons\new-prompt-icons\pouring.png` — dark storm cloud material
- `C:\visualstudio\photoreal-icons\new-prompt-icons\fog.png` — mist look
- `C:\visualstudio\photoreal-icons\new-prompt-icons\lightning.png` — lightning look

## Exact file list

Generate **7 PNG masters**, 1024×1024, saved in:

```text
C:\visualstudio\photoreal-icons\effects\
```

Use these exact base names:

| Master file | Purpose in the card | Background to request | Composition |
| --- | --- | --- | --- |
| `cloud-1.png` | Free and backdrop clouds for partly cloudy / cloudy / snow / hail / lighter conditions | Transparent PNG (fallback: flat chroma green `#00FF00`) | Single white cumulus, ~70–75 % of width, generous margin |
| `cloud-2.png` | Second cloud variant, wider layered cloud bank | Transparent PNG (fallback: flat chroma green `#00FF00`) | Single white/light-gray layered cloud bank, ~80 % of width |
| `cloud-3.png` | Dark cloud for rain, pouring, storms, exceptional and tropical storm | Transparent PNG (fallback: flat chroma green `#00FF00`) | Single dark storm cloud, ~75 % of width, no rain or lightning |
| `bolt.png` | Lightning bolt for storm conditions (`lightning`, `lightning-rainy`, `exceptional`, `tropical-storm`) | **Pure solid black `#000000`** (not transparent) | Single vertical bolt with branches, ~80 % of height, centered |
| `rain-texture.png` | Rain streak texture layer for `rainy`, `pouring`, storms, tropical storm | **Pure solid black `#000000`** (not transparent) | Almost vertical rain streaks over the whole square, fading before edges |
| `fog-1.png` | Light wispy mist band | Transparent PNG (fallback: flat chroma green `#00FF00`) | Thin translucent mist band, ~35–45 % of height |
| `fog-2.png` | Denser low fog band | Transparent PNG (fallback: flat chroma green `#00FF00`) | Rolling low fog bank, ~40–50 % of height |

Do **not** generate snow, hail, stars, motes, dust, wind or sun rays: those CSS effects already
look realistic at their small size.

Notes:

- Gemini should output square 1024×1024 PNGs. Keep the whole element inside the frame with empty
  margin; horizontal elements (clouds, fog) should be centered in a horizontal band, not stretched
  corner to corner.
- For transparency: request a real alpha-channel PNG. If the model cannot produce transparency,
  request a flat uniform chroma-green (`#00FF00`) background with no gradients or shadows on the
  background. Do not use white, gray or scene backgrounds for clouds/fog.
- For `bolt.png` and `rain-texture.png` the background must be pure solid black `#000000`. That
  lets the post-processing turn brightness into alpha for a glowing additive effect.
- If Gemini offers several candidates, keep the best one and save it with the exact file name.
  You can keep extra candidates as `cloud-1-alt.png`, etc.; they will not be integrated unless
  needed.

## Master prompt

Attach the style reference images above and use this prompt, replacing `{OBJECT}` and
`{BACKGROUND}`:

```text
{OBJECT}
Photorealistic 3D render, single isolated weather effect element for a premium weather card,
centered in a square 1024x1024 frame with generous empty margin on every side.
Match the cloud material, volumetric texture, lighting, color palette, camera angle and level
of realism of the attached style reference images. Soft studio lighting from the upper left,
volumetric materials, cool blue-gray shadows, neutral color grade, no outlines or cel shading.
Background: {BACKGROUND}
No text, no letters, no numbers, no logo, no watermark, no border, no frame, no checkerboard,
no people, no faces, no ground, no horizon, no landscape, no extra objects, no collage, no crop
at the edges. Do not use cartoon, illustration, painterly, flat vector, 2D, emoji or clip-art
styles.
```

Use `{BACKGROUND}` values:

- Clouds and fog: `transparent PNG with a real alpha channel, no checkerboard and no background
  elements. If alpha is not supported, use a flat uniform chroma-green (#00FF00) background with
  no gradients or shadows.`
- Bolt and rain: `pure solid black (#000000) background with no stars, clouds, gradients, noise
  or other elements.`

## Per-file prompts (`{OBJECT}`)

### `cloud-1.png`

```text
A single isolated fluffy white cumulus cloud, three-quarter view, compact rounded silhouette
with billowing lobes, bright sunlit white tops, soft cool blue-gray shaded underside, dense
realistic volumetric cloud texture, filling about 70-75% of the frame width and staying fully
inside the frame with generous empty margin on every side, no other clouds.
```

### `cloud-2.png`

```text
A single isolated wide stratocumulus cloud bank, clearly different from a compact cumulus:
an elongated horizontal shelf made of many small soft rolls and layered bands, flat layered
base, wispy trailing edges, soft silver-white sunlit top and light blue-gray shaded underside,
realistic volumetric cloud texture, filling about 85% of the frame width but only about 30-35%
of the frame height, centered, fully inside the frame with generous empty margin on all sides.
No tall domed tower, no compact round cumulus shape, no other clouds.
```

### `cloud-3.png`

```text
A single isolated dark storm cloud (cumulonimbus), heavy dense billows in slate blue, charcoal
gray and dark steel tones, dramatic shaded base with subtle lighter edges, realistic volumetric
cloud texture, no rain, no lightning, no hail, horizontal composition filling about 75% of the
frame width, fully inside the frame with generous empty margin on all sides, no other clouds.
```

### `fog-1.png`

```text
A single low horizontal band of thin translucent mist, soft featureless wisps and streaks of
haze, no rounded cloud puffs and no billowing lobes, cool white and light gray tones, fading
smoothly to transparency on every side, horizontal band filling about 85% of the frame width
and only about 20-30% of the frame height, centered, no hard outline, no ground.
```

### `fog-2.png`

```text
A single low horizontal bank of denser rolling fog, layered soft haze and slow mist waves,
no defined cumulus puffs or cloud lobes, brighter gray-white center fading smoothly to
transparency on every side, horizontal band filling about 90% of the frame width and only
about 28-36% of the frame height, centered, no hard outline, no ground.
```

### `bolt.png`

```text
One single photorealistic lightning bolt, vertical, jagged main channel with two or three
thinner side branches, intense white core fading into an electric blue glow along the channel,
natural photographic lightning shape, centered and filling about 80% of the frame height with
generous empty margin on all sides, isolated on pure solid black (#000000), no clouds, no sky,
no landscape, no ground, no stars, no other bolts.
```

### `rain-texture.png`

```text
A photoreal rain streak texture on a pure solid black (#000000) background, many thin rain
streaks falling nearly vertically with about 5-8 degrees slant, varied lengths, thicknesses and
brightness, a few bright foreground streaks and many faint distant streaks, soft motion blur,
evenly distributed across the entire square with no dense cluster, streaks fade out before the
canvas edges and no streak touches the border, no clouds, no water splashes, no ground, no
puddles, no text.
```

## Acceptance checklist

Before considering a master ready:

- 1024×1024 PNG with the exact base name in `C:\visualstudio\photoreal-icons\effects\`.
- Clouds/fog: clean transparent background or flat chroma green; no gray/colored rectangle, no
  checkerboard, no text or watermark; soft edges fade out without being cut by the frame.
- Bolt/rain: pure black background, only the bolt/streaks visible, no gray box, noise gradient,
  clouds, ground, stars or second bolt.
- Lighting and palette match the icon pack (upper-left soft light, cool blue-gray shadows,
  photoreal volumetric texture, no cartoon/flat outlines).
- No part of the main element is cropped by the canvas edge.

## Post-processing and integration (done after delivery)

1. Clean the alpha channel / key out chroma green or black (luminance to alpha for bolt and
   rain), remove low-alpha noise and feather the edges so nothing shows a rectangular boundary.
2. Normalise framing and export WebP (quality 88, alpha) to `icons/photoreal/effects/`:
   `cloud-1.webp`, `cloud-2.webp`, `cloud-3.webp`, `bolt.webp`, `rain-texture.webp`,
   `fog-1.webp`, `fog-2.webp`.
3. Use them in the realistic effect style (clouds as sprites, bolt image, tileable/animated rain
   texture and fog bands) while keeping the current CSS effects as automatic fallback when the
   `icons/photoreal/effects/` assets are missing.
4. Keep static mode (`option_static_icons`) and `prefers-reduced-motion` working, add checks to
   release workflows/assets (`.releaserc`, verify step) and test on light/dark themes.
