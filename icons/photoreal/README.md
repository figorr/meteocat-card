# Photoreal weather icon pack

Original icons generated for Meteocat Card with Google Gemini in December 2026. They are
not taken from any third-party icon pack. The prompts used to generate them are kept in
`docs/photoreal-icons-prompts.md`.

- 18 WebP files, 384×384, transparent background.
- `effects/` contains 7 photoreal effect sprites (clouds, storm cloud, lightning bolt, rain texture
  and fog banks) used by the realistic header effects, with the CSS effects as automatic fallback.
- Normalised framing: the main content fills about 90 % of the canvas.
- Soft glows, halos and mist are feathered to transparency (no rectangular crop edges).
- Masters were 1024×1024 PNG files; the WebP files are the ones shipped with the card.
- Names match the condition mapping used by the `photoreal` icon pack:
  `clear-day`, `clear-night`, `partlycloudy-day`, `partlycloudy-night`, `cloudy`, `rain`,
  `pouring`, `lightning`, `lightning-rain`, `hail`, `snow`, `sleet`, `fog`, `wind`,
  `exceptional`, `unknown`, `dust` and `tropical-storm`.
