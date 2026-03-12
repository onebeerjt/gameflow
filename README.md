# GameFlow

GameFlow is a premium sports attention engine built to answer one question instantly: **What game should I watch right now?**

It aggregates live and upcoming matchups from ESPN public scoreboards, normalizes them into one model, ranks them by an explainable attention score, and surfaces the best current game with direct official watch destinations.

## MVP Features

- Best Game Right Now hero with live score bug UI
- Also Good Right Now ranked horizontal row
- Starting Soon row (next 2 hours)
- Signature **Hop to Best Game** action
- Sport filters: All, NBA, NFL, MLB, NHL, Soccer
- Explainable attention scoring with reason tags
- Official watch/search links (ESPN, YouTube TV, Fubo, Apple TV, league pages)

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Framer Motion

## Data Sources

ESPN public scoreboards:

- `https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard`
- `https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard`
- `https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard`
- `https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard`
- `https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard`
- `https://site.api.espn.com/apis/site/v2/sports/soccer/usa.1/scoreboard`

## Local Development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, import the repo.
3. Framework preset: `Next.js` (auto-detected).
4. No extra env vars are required for MVP.
5. Deploy.

## Project Structure

- `app/` App Router pages and global styles
- `components/` reusable UI modules (`HeroGameCard`, `ScoreBugCard`, badges, timers)
- `lib/` ESPN fetchers, normalization, scoring, and watch-link logic

## Notes

- Game data is revalidated every 30 seconds.
- If no live game is available, GameFlow promotes the top-ranked upcoming game.
- Attention scoring and rivalry/team configs are isolated in `lib/attention.ts` for easy iteration.
