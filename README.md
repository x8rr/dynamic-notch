# dynamic-notch

A little Dynamic Island-style notch built with React, Tailwind and [Motion](https://motion.dev). Hover it and it springs open into a bigger rounded panel.

## Run it

```bash
bun install
bun run dev
```

npm works too (`npm install && npm run dev`).

## Build

```bash
bun run build
```

The output lands in `dist/`.

## Tweaking

The notch lives in `src/App.tsx`. Its expanded size and corner radius are in the `whileHover` prop, and the spring feel is in `transition`.

## Stack

- React 19 with the React Compiler
- Vite
- Tailwind CSS v4
- Motion
- Oxlint

## License

MIT, see [LICENSE](LICENSE).


## note from developer
i wrote the code from scratch with no ai but claude created this repo don't attack me for "vibecoding"
