# Daily MVPs - Build & Ship 100+ SGD MRR Ideas

Daily automated pipeline: **Research trends → Generate 5 ideas → User selects 1 → Build MVP → Deploy to Vercel → Ship**

## Project Structure

Each day gets its own folder: `/day-N-projectname/`

```
daily-mvps/
├── day-1-capvid/              # CapVid - AI Caption Generator
│   ├── app/
│   ├── lib/
│   ├── package.json
│   └── README.md
├── day-2-[project]/
├── day-3-[project]/
└── ...
```

## Current Projects

### Day 1: CapVid
- **What**: AI video caption generator (TikTok/YouTube Shorts)
- **Status**: MVP built, ready for Vercel
- **Revenue**: Freemium ($0 / $9.99 / custom)
- **Repo**: `/day-1-capvid`
- **GitHub**: https://github.com/leejin3000/captions-vid (will merge to monorepo)

### Day 2: Monitor Project (Planned)
- **What**: URL monitoring SaaS with Telegram alerts + Stripe billing
- **Status**: 26 user stories defined, decision pending (Ralph vs Claude Code)
- **Revenue**: 100+ SGD MRR target
- **Repo**: `/day-2-monitor`

## Daily Workflow

**9:00 AM SGT** - Ideation
- Ollama generates 5 viable ideas (100+ SGD MRR potential)
- Ideas posted to Telegram with inline buttons

**User selects 1 idea**
- Build phase starts

**Build (~2-3 hours)**
- Claude Code or sub-agent implementation
- TypeScript + Next.js 14 (standard)
- Stripe + free tier included
- Vercel-deployable

**Deploy**
- Push to GitHub monorepo
- Manual Vercel connection
- Live link sent to Telegram

## Tech Stack

Each project uses:
- **Framework**: Next.js 14 + TypeScript
- **UI**: Tailwind CSS
- **Payments**: Stripe (freemium)
- **Hosting**: Vercel
- **Database**: Supabase (as needed)

## Getting Started with a New Project

```bash
# 1. Create day folder
mkdir day-N-[projectname]
cd day-N-[projectname]

# 2. Initialize Next.js
npx create-next-app@latest . --typescript --tailwind

# 3. Add Stripe + auth basics
npm install stripe bcryptjs jsonwebtoken

# 4. Build!
```

## Deployment

Each project has its own Vercel deployment:
- Connect GitHub to Vercel
- Set environment variables per project
- Deploy on push to `main`

## Metrics & Tracking

- **Ideas generated/month**: 30
- **Conversion to shipped**: Track %
- **Revenue by project**: Aggregate Stripe data
- **Token usage**: Daily report (23:55 SGT)

## Cost

- **Research**: ~$0.10/day (Ollama free)
- **Build**: ~$2-5/day (Claude Sonnet)
- **Hosting**: ~$0/mo (Vercel free tier)
- **Stripe**: 2.9% + $0.30 per transaction

---

**Last updated**: 2026-02-07  
**Next build date**: 2026-02-08 09:00 AM SGT
