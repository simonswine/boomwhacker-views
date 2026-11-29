# Little Beats

A browser-based Boomwhacker play-along with sheet music for Frère Jacques and the chorus of Jingle Bells. Notes are labelled as well as coloured; C⁺ indicates the higher C.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Choose a song, press play, and follow the highlighted notes. Sound and tempo can be adjusted in the player. The score scrolls horizontally on narrow screens.

```sh
npm test
npm run lint
npm run build
```

Song data and tube colours live in `src/music.ts`; notation is rendered by `src/components/Score.tsx` using VexFlow. Audio is generated locally using Web Audio; no server is required.
