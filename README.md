# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Higgsfield hero video

The hero opens on an interactive Three.js landscape. The three project
buttons change the crystal and camera framing and link to the project cards.
Pause freezes the animation. The scene respects reduced-motion preferences.

To offer an optional Higgsfield film, save a silent, seamless MP4 at
`public/media/hero.mp4` and add this to `.env.local`:

```dotenv
VITE_HIGGSFIELD_HERO_VIDEO=/media/hero.mp4
```

Restart Vite or rebuild the production site to show the Film button. A matching
clip would show a faceted violet crystal, mint orbital rings, and a starry
mountain horizon, with a slow camera move.
