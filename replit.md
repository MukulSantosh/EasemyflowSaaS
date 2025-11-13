# EaseMyFlow - SaaS Application Platform

## Overview

EaseMyFlow is a modern full-stack SaaS platform that allows users to discover, explore, and deploy business applications using a credit-based system. The platform features a public-facing landing page, user portal for managing credits and deployments, and an admin dashboard for managing apps and users. Users receive 100 free credits upon registration and can purchase additional credits through integrated payment providers (Stripe and Razorpay).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Wouter for client-side routing instead of Next.js (despite initial requirements)

**UI Component System**: shadcn/ui components built on Radix UI primitives with Tailwind CSS styling. The design follows a "new-york" style with custom color theming supporting both light and dark modes.

**State Management**: React Query (TanStack Query) for server state management with custom query client configuration. Local state uses React hooks and context where appropriate.

**Styling System**: Tailwind CSS with custom design tokens defined in CSS variables. Design follows minimalist principles inspired by Linear, Vercel, and Stripe with:
- Typography system using Inter/DM Sans/Geist fonts
- Consistent spacing primitives (2, 4, 6, 8, 12, 16, 20, 24)
- Elevation system using subtle shadows and transparency
- Component variants with hover and active states

**Build Tool**: Vite with custom configuration for development and production builds

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript

**API Design**: RESTful API endpoints under `/api` namespace:
- `/api/apps` - Application management (list, search, featured, highlighted)
- `/api/auth` - User authentication (login, register)
- `/api/users` - User management
- `/api/transactions` - Credit transaction history

**Authentication**: Session-based authentication stored in localStorage on the client side. The system differentiates between regular users and admin users through the `isAdmin` flag.

**Data Access Layer**: Storage abstraction layer (`IStorage` interface) currently implemented with in-memory storage (`MemStorage`). This allows for easy migration to a database implementation without changing the API layer.

### Data Storage

**Current Implementation**: In-memory storage with seed data for development/demo purposes

**Planned Database**: PostgreSQL configured through Drizzle ORM with schema defined in `shared/schema.ts`. The configuration expects a `DATABASE_URL` environment variable for Neon serverless PostgreSQL.

**Schema Design**:
- **Users Table**: Stores user credentials, admin status, and credit balance
- **Apps Table**: Application metadata including name, description, image, category, credit cost, and feature flags (highlighted, featured)
- **Transactions Table**: Credit transaction history linking users to apps with amount and description

**ORM Configuration**: Drizzle Kit configured for PostgreSQL dialect with migrations output to `/migrations` directory

### Authentication & Authorization

**Authentication Mechanism**: Username/password authentication with credentials validated server-side and user object stored in localStorage client-side

**Authorization Levels**:
- Regular users: Can browse apps, view portal, manage their credits
- Admin users: Can access admin dashboard at `/admin` route with full CRUD operations on apps and users

**Session Management**: Client-side session persistence using localStorage. Users are redirected based on role (admins to `/admin`, regular users to `/portal`)

### External Dependencies

**UI Component Libraries**:
- Radix UI - Headless component primitives (accordion, dialog, dropdown, tabs, toast, etc.)
- shadcn/ui - Pre-styled components built on Radix
- Lucide React - Icon system

**Payment Integration** (Configured but not fully implemented):
- Stripe (via `@stripe/stripe-js` and `@stripe/react-stripe-js`)
- Razorpay (mentioned in requirements but not yet integrated in codebase)

**Database**:
- Drizzle ORM - Type-safe database toolkit
- Neon Serverless PostgreSQL - Serverless PostgreSQL provider
- PostgreSQL session store via `connect-pg-simple`

**Development Tools**:
- Vite - Build tool and dev server
- TypeScript - Type safety across frontend and backend
- ESBuild - Server bundling for production
- Replit-specific plugins for development environment

**Routing**: 
- Wouter - Lightweight client-side routing (chosen over Next.js routing)

**Form Management**:
- React Hook Form - Form state and validation
- Zod - Schema validation (integrated with Drizzle)

**Date Utilities**: date-fns for date formatting and manipulation