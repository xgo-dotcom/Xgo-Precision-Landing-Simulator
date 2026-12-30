# Xgo Precision Landing Simulator

**Version:** v1000.0  
**Suggested price:** A$20/month  
**Status:** Live: https://xgo-dotcom.github.io/Xgo-Precision-Landing-Simulator/

A phone-first, dark-terminal, offline simulation of vision/lidar-style hazard detection for precision landing. Generate an 8 × 8 terrain grid with hazards, run a simulated lidar sweep, pick a landing target, step through descent while watching fuel and altitude, read a safe / caution / unsafe verdict, reset, and export the run as JSON.

## Honest limits

- Simulation / educational only.
- Not flight software, not autopilot, and not navigation.
- No real lidar, vision, cameras, GPS, radar, sensors, spacecraft, or landing capability.
- Invented terrain and simplified scoring; verdicts are teaching examples, not flight decisions.
- Never use this for real flight, drones, rockets, or safety decisions.
- Offline / local only: no network, accounts, tracking, uploads, or external scripts. Export stays on the device.

## Features

- Animated stylised hero (lander descending to a cratered surface, thruster and hazard-grid glow) with 3D pop-out rail buttons; hero and hazard grid support pinch, wheel, +/− button zoom, drag pan and reset. Reduced-motion shows a static hero.
- Left scrolling icon rail with Overview, Grid, Descent, Telemetry, Export, Limits, and Help sections.
- Seeded terrain generation (same seed = same grid) with hazard-density control.
- Hazard types: clear, rock, slope, crater, and dust, each with elevation, slope, and risk score.
- Landing target picker: tap any cell, or pick the safest target automatically.
- Simulated lidar sweep that scans all 64 cells.
- Descent simulation: step, auto-run, hover/hold, abort to safe altitude, refuel (sim only), and reset.
- Fuel and altitude bars, telemetry stats, and an event log.
- Safe / caution / unsafe verdict combining target risk, fuel, and descent rate.
- Export JSON locally: build, copy, download, or clear.

## Run locally

Open `index.html` in a browser. No build step, server, or internet connection is needed.

## Test

```sh
node test.js
```

The test suite checks file structure, offline rules, controls, honest-limits wording, and the simulation logic.

## Files

Exactly 8 files: `index.html`, `README.md`, `LICENSE`, `CODEOWNERS`, `CONTRIBUTING.md`, `BRANCH-PROTECTION.md`, `CODE_OF_CONDUCT.md`, `test.js`.

Also included in this package: `.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `CHANGELOG.md` · `PRIVACY.md` · `SECURITY.md` · `SUPPORT.md` · `icon.webp` — support, privacy, security, licence and GitHub permission files where shown. Ask first / pull request only / only moelzy merges; never send passwords, card details or codes.

## Licence

Copyright © Joel Garland / Xgo. All Rights Reserved. See `LICENSE`.

## Contributing

Ask first, pull-request only, and moelzy merges. See `CONTRIBUTING.md`.


## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, spacey 3D icon buttons, smaller clearer font.
- Labelled SVG picture diagram in Guide/Help: Scan terrain → Pick target → Step descent → Touch down.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Precision Landing Simulator uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: No real lidar, vision, cameras, GPS, radar, sensors, spacecraft, or landing capability.
