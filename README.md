# RoomieBalance

A psychologically engaging budget tracking and expense-splitting web app for you and your roommate, designed to make daily financial tracking feel rewarding rather than tedious.

## Features

- **Personal Budget Tracking** - Set monthly budgets per category with animated progress bars
- **Expense Splitting** - Log shared expenses with automatic 50/50 split or custom ratios
- **Gamification** - Daily streaks, XP system, levels, and achievements
- **Real-time Sync** - Live balance updates when roommates add expenses
- **Dark Glassmorphism UI** - Beautiful dark mode with frosted glass effects and neon accents
- **PWA Support** - Installable on mobile with offline capabilities

## Tech Stack

- **Framework**: Next.js 14+ with TypeScript
- **Styling**: Tailwind CSS with custom glassmorphism design
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL + Auth + Real-time)
- **State**: Zustand for local UI state
- **Charts**: Recharts
- **Celebrations**: canvas-confetti

## Getting Started

### 1. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your Project URL and anon/public key from Settings > API
3. Run the SQL from `supabase-setup.sql` in the Supabase SQL Editor

### 2. Configure Environment

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── dashboard/          # Main dashboard
│   ├── expenses/           # Expense list
│   ├── budgets/            # Budget management
│   ├── split/              # Split expenses view
│   ├── profile/            # User profile & settings
│   └── onboarding/         # New user setup
├── components/
│   ├── layout/             # AppShell, Header, BottomNav
│   ├── dashboard/          # QuickStats, BalanceCard, StreakDisplay
│   ├── budget/             # BudgetCard, SpendingChart
│   ├── expenses/           # QuickAddBar, ExpenseList
│   ├── split/              # SplitList, SettlementCard
│   ├── gamification/       # XPDisplay, AchievementGrid
│   ├── celebrations/       # ConfettiExplosion, LevelUpModal
│   └── ui/                 # GlassCard, AnimatedButton, etc.
├── hooks/                  # useStreak, useXP, useHaptics
├── store/                  # Zustand store
├── lib/                    # Utilities and Supabase clients
├── constants/              # Categories, achievements, gamification
└── types/                  # TypeScript interfaces
```

## Psychology Principles

| Feature | Psychology Principle | Why It Works |
|---------|---------------------|--------------|
| Daily Streak Counter | Habit loops + Loss aversion | Fire emoji grows; creates commitment |
| XP & Levels | Gamification | Progress bars fill, celebrations reward consistency |
| Achievement Badges | Variable rewards + Collection | 20+ badges trigger dopamine |
| "Money Kept" Framing | Loss aversion | Positive framing feels better |
| Roommate Comparison | Social accountability | Gentle competition keeps both engaged |
| Quick-Add Bar | Friction reduction | < 5 seconds to log = habit sticks |
| Confetti Explosions | Micro-celebrations | Makes saving feel fun |

## Currency

The app uses INR (₹) as the default currency. To change this, modify the `formatCurrency` function in `src/lib/formatters.ts`.

## License

MIT
