# CapVid - AI Video Caption Generator

Generate AI-powered captions for short-form videos instantly. Built with Next.js, OpenAI Whisper, and Stripe for freemium monetization.

## Features

- 🎥 **Video Upload** - Drag-and-drop interface for video uploads
- 🤖 **AI Transcription** - Powered by OpenAI Whisper API
- 🔥 **Caption Burning** - Automatically burns captions into videos
- 💳 **Freemium Model** - Free tier with upgrades via Stripe
- 🔐 **Secure Auth** - JWT-based user authentication
- 📊 **Usage Tracking** - Monthly video quotas per plan

## Plans

- **Free**: 1 video/month
- **Pro**: 10 videos/month ($9.99)
- **Enterprise**: Unlimited videos (custom pricing)

## Quick Start

### Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your API keys:

```bash
cp .env.example .env.local
```

Required:
- `OPENAI_API_KEY` - From https://platform.openai.com
- `JWT_SECRET` - Any random string for auth tokens
- `STRIPE_SECRET_KEY` + `STRIPE_PUBLIC_KEY` - From https://stripe.com

### Deployment to Vercel

1. Push to GitHub (already done)
2. Go to https://vercel.com/new
3. Import `leejin3000/captions-vid`
4. Add environment variables from `.env.example`
5. Deploy

## Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **UI**: Tailwind CSS
- **AI**: OpenAI Whisper API
- **Auth**: JWT + bcryptjs
- **Payments**: Stripe
- **Hosting**: Vercel

## File Structure

```
app/
  ├── page.tsx          # Homepage
  ├── dashboard/        # User dashboard
  ├── login/            # Login page
  ├── signup/           # Signup page
  ├── pricing/          # Pricing page
  └── api/              # Backend routes
      ├── auth/         # Authentication
      └── stripe/       # Stripe webhooks
lib/
  ├── db.ts             # Database (in-memory for MVP)
  └── utils.ts          # Utilities
```

## License

MIT
