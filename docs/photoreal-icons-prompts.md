# Photoreal weather icon pack — generation prompts

These icons are original to Meteocat Card. They were generated with Google Gemini in
December 2026 and normalised for the card; no images from other cards or icon packs are
included. The masters are 1024×1024 PNG with transparency; the pack ships 384×384 WebP files.

## Style rules

- Photorealistic 3D render, volumetric clouds, soft studio lighting from the upper left.
- One isolated object per image, centred, about 75–80 % of the square frame, generous margin.
- Transparent background with a real alpha channel (or a flat chroma-green background if the
  model cannot output transparency; the background is then removed and despilled).
- No text, logos, watermarks, borders, frames, checkers, people, faces or extra objects.
- No cartoon, flat vector, 2D, emoji or clip-art styles.
- Day/night pairs keep the same composition and scale; only the lighting changes.

## Master prompt

```text
{ICON}
Photorealistic 3D render, single isolated weather icon, centered, filling about 75-80% of a
square frame with generous empty margin around it. Transparent background with a real alpha
channel, PNG, no checkerboard pattern (or flat uniform chroma-green background if alpha is
not supported). Soft studio lighting from the upper left, volumetric materials, cool
blue-gray shadows, warm highlights, subtle rim light, neutral color grade. Match the cloud
material, lighting, palette, camera angle and scale of the attached style reference images.
No text, no letters, no numbers, no logo, no watermark, no border, no frame, no checkerboard,
no people, no faces, no extra objects, no collage, no crop at the edges. Do not use cartoon,
flat vector, 2D, emoji or clip-art styles.
```

## Icon list

| File | Home Assistant condition | `{ICON}` description |
| --- | --- | --- |
| `clear-day` | `sunny`, `clear` | A radiant sun, warm white-gold orb with a soft luminous corona, no face. |
| `clear-night` | `clear-night` | A pale silver moon with subtle craters and a cool glow, no face. |
| `partlycloudy-day` | `partlycloudy` (day) | A fluffy white cumulus cloud with a rich golden sun peeking from behind. |
| `partlycloudy-night` | `partlycloudy` (night) | A moonlit silver-blue cumulus cloud with the moon peeking from behind. |
| `cloudy` | `cloudy` | Layered soft overcast clouds in white and blue-gray, neutral daylight. |
| `rain` | `rainy` | A medium gray-blue cloud with steady translucent rain streaks. |
| `pouring` | `pouring` | A darker heavy cloud with dense slanted rain. |
| `lightning` | `lightning` | A dark cumulonimbus with a bright white-blue bolt and glow, no rain. |
| `lightning-rain` | `lightning-rainy` | A dark storm cloud with rain and a bright bolt. |
| `hail` | `hail` | A gray storm cloud dropping round white hailstones. |
| `snow` | `snowy` | A pale soft cloud with delicate snowflakes. |
| `sleet` | `snowy-rainy` | A gray cloud mixing rain streaks and snowflakes. |
| `fog` | `fog` | A low soft bank of pale layered mist and wisps. |
| `wind` | `windy`, `windy-variant` | A small cloud with translucent flowing wind ribbons. |
| `exceptional` | `exceptional` | A dramatic dark severe storm with lightning glow and heavy rain. |
| `unknown` | `unknown` | A soft neutral cloud with a subtle question mark formed by mist and light. |
| `dust` | `dust` (optional) | A warm ochre haze cloud of fine dust. |
| `tropical-storm` | `tropical-storm` (optional) | A rotating spiral tropical storm with curved rain bands. |

## Post-processing

1. Keep the 1024×1024 PNG masters.
2. Clean low-alpha background noise (alpha up to ~10 is zeroed and the remaining alpha is
   remapped) so soft glows do not leave a faint veil across the canvas.
3. Crop to the remaining alpha content, scale the longest side to ~346 px and centre on a
   384×384 transparent canvas.
4. Feather the outer ~11 % of the placed content (10–34 px) down to alpha 0 so halos, mist and
   soft edges fade out instead of being cut by a rectangular crop.
5. Export WebP (quality 88, alpha) to `icons/photoreal/`.
6. Check the whole set on white and dark backgrounds.
