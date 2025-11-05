# Davidson MVP — Interpretación Radical & Teoremas T (ES/EN)

This is a minimal, production-ready scaffold you can open in VS Code and extend with Claude Code, Gemini CLI, or GPT‑Codex.

## Quick start

```bash
cd apps/web
npm i
npm run dev
```

## What’s included

- Vite + React + TypeScript
- Tailwind CSS
- React Router
- Zustand (state)
- i18next (ES/EN switch)
- Minimal routes: Tour, Observations, Builder, RestrictionLab, TarskiLab, T-Theory Lab, MetaphorPlay
- Seed data & simple scoring stub (evaluate.ts)

## Scripts

- `npm run dev`: start dev server
- `npm run build`: build for production
- `npm run preview`: preview build
```

Open http://localhost:5173
```

## Next steps

- Flesh out the scoring logic in `src/domain/evaluate.ts`
- Add exercises and teacher mode
- Connect to a persistence layer if desired
