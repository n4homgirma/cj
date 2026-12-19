# Retrofy concept

Tap-through onboarding and paywall concept by Nahom Girma. Unofficial, not affiliated with CJ Apps.

```
npm run dev
```

## Structure

- `components/` is the page around the phone: side panels, iPhone frame, version history.
- `versions/v1/` is everything version 1 needs: screens, parts, data, styles. Its icons are in `public/v1/`.
- `versions/index.ts` lists the versions, newest first. The first one opens by default.

## Adding a version

1. Copy `versions/v1` to `versions/v2` and `public/v1` to `public/v2`.
2. In the copy, replace the `v1` id, the `.v1` class, the `v1-` prefixes and the `/v1/icons/` paths with `v2`.
3. Update the date, summary and Figma link in `versions/v2/index.ts`.
4. Import `../versions/v2/styles.css` in `app/globals.css` and put `v2` first in `versions/index.ts`.

Leave finished versions alone. If a new version needs a different color, add a new token instead of changing one in `app/globals.css`.
