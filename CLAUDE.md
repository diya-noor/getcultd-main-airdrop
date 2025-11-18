# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Install**: `npm ci`
- **Dev server**: `npm run dev` (uses Turbopack, runs on http://localhost:3000)
- **Build**: `npm run build`
- **Start**: `npm run start`
- **Lint**: `npm run lint` (Next.js ESLint with TypeScript rules)
- **Format**: `npm run fmt` (Prettier)
- **Tests**: No test framework configured. If adding tests, prefer Vitest + React Testing Library with scripts: "test", "test:watch", and support `-t` for single test runs

## Pre-Development Checklist

Always run these commands before making changes:

1. `npm run lint` - Check for linting errors
2. `npm run build` - Ensure build succeeds

Always run these commands after making changes:

1. `npm run lint` - Verify no new linting errors
2. `npm run build` - Ensure build still succeeds

## Tech Stack & Architecture

### Core Technologies

- **Next.js 15** with App Router and TypeScript (strict mode)
- **React 18** with Server Components by default (mark Client Components with "use client")
- **Tailwind CSS** for styling with custom design system
- **Radix UI** for primitive components (Dialog, Popover, Switch, etc.)
- **Viem + Wagmi** for Ethereum wallet integration (MetaMask, Mainnet/Linea chains)
- **Solana Web3.js** with wallet adapters for Solana blockchain integration
- **@tanstack/react-query** for server state management
- **Zustand** for client-side state management
- **Iron Session** for authentication with JWT tokens
- **Lucide React** for icons
- **Sonner** for toast notifications

### Authentication System

- Session-based auth with `iron-session` using `fetchWithAuth` utility in `lib/session.ts`
- Automatic token refresh handling for API calls
- X (Twitter) OAuth integration for social login
- Protected routes via session middleware

### API Integration

- External API communication via `lib/api.ts` utilities
- Centralized `fetchWithAuth` for authenticated requests
- Environment-based API URL configuration (`NEXT_PUBLIC_API_URL`)
- RESTful endpoints under `app/api/` for server-side operations

### State Management Architecture

- **Server state**: React Query for data fetching/caching
- **Client state**: Zustand stores (see `stores/` directory)
  - `my-account.ts`: Account modal state
  - `airdrop-modal.ts`: Campaign join modal state
  - `tour.ts`: App tour state
- **Form state**: Local component state (no global form library)

### Component Organization

```
components/
├── ui/           # Reusable UI primitives (Button, Dialog, etc.)
├── dashboard/    # Campaign dashboard and leaderboard components
├── modals/       # Modal components (campaign join, tour, withdraw)
├── my-account/   # User account management components
├── start-earning/ # Campaign listing and management
└── wallet/       # Web3 wallet connection components
```

### Key Data Flow Patterns

1. **Campaign Management**: Fetch campaigns → Display in tables → Join via modal → Track participation
2. **Leaderboard System**: Real-time rankings with infinity board and heatmap visualizations
3. **Token Rewards**: Track earnings → Request withdrawals → View transaction history
4. **Social Integration**: X OAuth → Post tracking → Reward calculation

### Custom Hooks Pattern

- Located in `hooks/` directory
- Follow naming: `get-[resource].ts` for data fetching
- Use React Query for caching and error handling
- Example: `useMe()` hook for current user data

### Styling Conventions

- Custom design system with CSS variables in `globals.css`
- Custom colors: `custom-purple: #9747FF`
- Custom shadows for cards and tables
- Responsive design with mobile-first approach
- Dark mode support via `next-themes`

### Environment Variables

- `NEXT_PUBLIC_API_URL`: External API base URL
- `NEXT_PUBLIC_APP_URL`: Application base URL
- `NEXT_PUBLIC_METAMASK_API_KEY`: MetaMask SDK key
- `SESSION_SECRET`: Iron session encryption key

## Code Style Guidelines

- **File naming**: kebab-case for files, PascalCase for React components
- **Import ordering**: External packages → Internal modules → Relative imports
- **Type definitions**: Centralized in `app/types.ts` for shared types
- **Error handling**: Never swallow errors; use toast notifications via Sonner
- **API patterns**: Centralize fetch logic, avoid logging secrets
- **Comments**: Only add when explicitly requested
- **Utility functions**: Use `clsx` and `tailwind-merge` for conditional styling
- **Icons**: Use Lucide React for consistent iconography

## Project-Specific Patterns

### Campaign System

- Campaigns have lifecycle states (not_started, running, ended, upcoming)
- Participants earn points/tokens through social media actions
- Daily reward pools distributed among active participants
- Withdrawal system for earned tokens

### Leaderboard Features

- Real-time rankings with infinity scroll
- Heatmap visualization using treemap algorithm
- Top 3 winners display with social metrics
- Performance-based reward distribution

### Web3 Integration

- **Ethereum**: MetaMask wallet connection required for withdrawals
- **Solana**: Solana wallet adapter integration for Solana-based rewards
- Multi-chain support (Mainnet, Linea, Linea Sepolia)
- Wagmi configuration in `app/providers.tsx`
- Solana provider configuration for wallet connections
- Wallet address verification for security

## Project-Specific Features

### Referral System

- Comprehensive referral tracking system documented in `refferal_system.md`
- Two-tier rewards: dApp user referrals and Web3 project referrals
- Influence score-based qualification system
- Integrated with existing reward/withdrawal infrastructure

### Tour System

- Interactive app tour implemented via `tour/` directory and `stores/tour.ts`
- Modal-based onboarding experience for new users
- Zustand store for tour state management

# Important Development Reminders

- Do what has been asked; nothing more, nothing less
- NEVER create files unless absolutely necessary for achieving your goal
- ALWAYS prefer editing existing files over creating new ones
- NEVER proactively create documentation files (\*.md) or README files unless explicitly requested
- Use modular components for files that are getting larger

- Always prefer to use shadcn components and adapt them to match the styles instead of creating custom ones
