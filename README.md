<div align="center">

# RustonOS Welcome

**The first-run setup wizard for [RustonOS](https://github.com/Mentetiq/RustonOS): language, apps and theme in four steps, with a live desktop preview.**

![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![11 languages](https://img.shields.io/badge/Languages-11-7ce0b0)
![RTL](https://img.shields.io/badge/RTL-Arabic-ffb37a)
![License MIT](https://img.shields.io/badge/License-MIT-4cc38a)

<img src="docs/welcome.png" alt="RustonOS Welcome in English, dark theme" width="100%" />

</div>

---

## What is this?

This repository is the **Welcome (OOBE) wizard** of RustonOS, extracted into a small standalone Vite + React app so the onboarding experience can be developed, previewed and reviewed on its own.

It is the same code that runs inside the RustonOS shell (`src/onboarding/` in the main repository): the shell provides the `SetupDraft` state, and the wizard renders the steps and the live preview.

## Features

- **Four steps:** Language → Apps → Theme → Done.
- **11 languages:** English, Русский, Deutsch, Français, Español, Português (Brasil), Polski, Türkçe, 简体中文, 日本語 and العربية.
- **RTL-ready:** Arabic flips the wizard, the preview and the desktop mock with logical CSS.
- **Live desktop preview:** a faithful miniature of the RustonOS shell - wallpaper, taskbar with the crab, tray, clock, dock and the Qwark window - reacting instantly to language, theme and the chosen app set.
- **App presets:** Minimal, Comfort (default) and Everything, plus manual toggles. Files, Browser, Store and Settings are locked core apps.
- **Themes:** dark and light, applied to the whole wizard as you pick.
- **Accessible:** focus trap, `Enter`/`Esc`, `aria-live` announcements, `inert` background, and `prefers-reduced-motion` support that keeps short fades instead of full motion.

## Run locally

```bash
npm ci
npm run dev
```

Then open the printed address. Other scripts:

```bash
npm run check    # TypeScript, no emit
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  App.tsx              demo host: holds the draft, renders the wizard, shows the final screen
  onboarding/
    Welcome.tsx        the wizard: steps, presets, themes, summary, live preview
    welcome.css        visuals, animations, RTL, reduced motion
  i18n/                11 locales, dictionaries and Intl helpers
  appCatalog.ts       app catalog, categories and presets
  settings.ts         SetupDraft / options types and normalization
  icons.tsx           app icons
apps/catalog.json     catalog data
public/               wallpaper, app logos
```

## Keeping it in sync with RustonOS

The wizard is copied from the main repository, not forked: `src/onboarding/`, `src/i18n/`, `src/appCatalog.ts`, `src/settings.ts`, `src/icons.tsx`, `apps/catalog.json` and the assets in `public/` come from [Mentetiq/RustonOS](https://github.com/Mentetiq/RustonOS). Changes made here should be ported back there (and vice versa).

## License

MIT © Mentetiq and Yaroslav Potevskoy. See [LICENSE](LICENSE).
