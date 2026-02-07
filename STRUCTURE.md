# Daily MVPs - Monorepo Structure

## Convention

Each day's project follows this pattern:

```
day-N-[projectname]/
├── app/                    # Next.js 14 App Router
│   ├── api/               # Backend routes
│   ├── (auth)/            # Auth pages (login, signup)
│   ├── dashboard/         # User dashboard
│   ├── pricing/           # Pricing page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Tailwind styles
├── lib/                   # Utilities
│   ├── db.ts             # Database helpers
│   └── auth.ts           # Auth utils
├── public/                # Static assets
├── .gitignore
├── .env.example
├── next.config.js
├── package.json
├── postcss.config.js
├── README.md              # Project-specific README
├── tailwind.config.ts
└── tsconfig.json
```

## Standard Dependencies

```json
{
  "dependencies": {
    "next": "14.0.4",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "typescript": "5.3.3",
    "tailwindcss": "3.4.1",
    "stripe": "14.17.0",
    "bcryptjs": "2.4.3",
    "jsonwebtoken": "9.0.3"
  }
}
```

## Naming Conventions

- **Projects**: Snake_case, descriptive
  - `day-1-capvid`
  - `day-2-monitor-project`
  - `day-3-content-calendar`
  
- **Routes**: Kebab-case
  - `/api/auth/login`
  - `/api/stripe/webhook`
  - `/dashboard`
  
- **Components**: PascalCase
  - `HomePage`, `LoginForm`, `PricingCard`

## Commit Messages

Each project should have clean commit history:

```
Day N: Project Name - Initial MVP setup
Day N: Project Name - Add authentication
Day N: Project Name - Integrate Stripe
Day N: Project Name - Deploy to Vercel
```

## Deployment Checklist

Before shipping to Vercel:

- [ ] `.env.example` created with all required vars
- [ ] README updated with setup instructions
- [ ] GitHub pushed
- [ ] Vercel project created
- [ ] Environment variables set in Vercel
- [ ] Domain/URL tested
- [ ] Telegram notification sent with live link

## Adding a New Day

```bash
# 1. Create directory
mkdir day-N-projectname
cd day-N-projectname

# 2. Copy this structure (or scaffold with create-next-app)
cp -r ../day-1-capvid/* .
rm -rf .git node_modules

# 3. Update package.json name
"name": "day-N-projectname"

# 4. Build!
npm install
npm run dev
```

## Tracking Progress

Update root README.md with:
- Project name
- Status (Planning / Building / Deployed / Live)
- Revenue metrics
- Link to project folder

---

**This structure ensures consistency and speed across all daily builds.**
