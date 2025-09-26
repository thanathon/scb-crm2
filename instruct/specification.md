# SCBx Insurance Broker CRM — High-Level Solution & Architecture

## 1. Solution Overview
The MVP delivers a secure, browser-based CRM tailored for insurance agents. It focuses on actionable dashboards, deep customer insights, disciplined lead management, guided product pitching, lightweight chatbot support, and foundational admin tooling. The system is built on the existing Next.js 15 + React 19 stack with TypeScript, enabling server-side rendering (SSR) and edge-friendly APIs, while enforcing robust security controls around authentication, authorization, and rate limiting.

## 2. Capability Summary
| Domain | Key Capabilities |
| --- | --- |
| Agent Dashboard | Sales KPI cards, pipeline charts, daily activity alerts, campaign lead table, chatbot launcher |
| Customer Profile | Unified profile header, policies & financials view, activity timeline, product recommendations, contact log |
| Product Detail Modal | Rich modal with coverage, benefits, objections handling, pricing tiers |
| Lead Management | Inbox with filters, lead status progression, dedupe detection, activity snapshots |
| Chatbot Assistant | Customer lookup, lead lookup, contextual commands; optional FAQ knowledge base |
| Core Admin | User/role management, lead assignment strategy (manual/round-robin), campaign lead import |

## 3. Architecture At A Glance
- **Client:** Next.js App Router pages/components, Tailwind-based design system, React context for auth and layout state, Highcharts/Tailwind chart stubs for future integration.
- **Server APIs:** Next.js Route Handlers under `/app/api` for auth, leads, customers, admin operations, chatbot proxy. Middleware applies security headers, authentication, and rate limiting.
- **Data Layer:** Configurable repository interface with JSON storage for MVP; structured for future database (PostgreSQL) or services. Separate datasets for users, leads, customers, policies, activities, recommendations, and campaigns.
- **Security:** JWT session tokens with HttpOnly cookies, CSRF tokens, strict CSP/HSTS headers, rate limiting per endpoint, RBAC/permission checks.
- **Operations:** Turbopack-powered dev/build, Jest integration tests, deployment to Vercel or containerized environment with environment-managed secrets.

## 4. Frontend Solution Design
- **Routing Structure**
  - `/dashboard`: default agent landing page with KPI widgets, charts, alerts, lead table, chatbot drawer component.
  - `/customers/[id]`: customer profile route with tabbed layout (Overview, Policies & Financials, Activity, Recommendations, Contact Log).
  - `/leads`: lead management inbox + Kanban stages or segmented lists.
  - `/login`: secure auth form leveraging the existing AuthContext.
  - Admin namespace `/admin` for role-restricted screens (user management, lead assignment, imports).

- **State Management**
  - AuthContext retains user, CSRF token, and exposes login/logout.
  - React Query (planned future) or lightweight hooks for data fetching with caching/local state.
  - Component-level state for filters, selections, modal visibility.

- **UI Components**
  - Reuse existing design tokens and utility classes.
  - Extend `src/components/ui` with cards, tables, tabs, badges, charts wrappers.
  - Accessibility-first design (ARIA labels, focus management, keyboard navigation for modal/chatbot).

## 5. Backend & API Design
- **Auth & Security**
  - `/api/auth/login`, `/logout`, `/me` already scaffolded; connect to AuthService for credential validation, set secure session, issue CSRF token.
  - Extend permissions to cover roles: Agent, Manager, Admin; use `requireAuthorization` middleware per route.

- **Domain APIs (MVP JSON-backed)**
  - `/api/dashboard`: aggregates metrics (sales figures, pipeline stats, alerts). Uses services to query leads, policies, activities.
  - `/api/customers/[id]`: returns profile, policies, financial summary, activity timeline, recommendations.
  - `/api/leads`: supports listing with filters, updates to status, dedupe check.
  - `/api/leads/[id]`: read/update specific lead, log activities.
  - `/api/products/[id]`: fetches product detail metadata for modal.
  - `/api/chatbot/search`: accepts query, matches customers/leads, optionally proxies FAQ knowledge base.
  - `/api/admin/users`: CRUD for user accounts with role assignment.
  - `/api/admin/lead-assignment`: configure manual/round-robin mapping.
  - `/api/admin/import`: accepts file upload metadata, schedules import (stub for MVP, persisted as JSON entry).

- **Services Layer**
  - Implement domain services in `src/lib/services` orchestrating repository calls, calculators, and security checks.
  - Compose metrics (conversion rate, premium totals) from leads + policies data.
  - Activity Alert engine identifies renewals, birthdays, pending follow-ups based on activity records.

## 6. Data & Storage
- **Entities (MVP)**
  - `User`: id, name, email, roleId, hashedPassword, status, assignedCampaigns.
  - `Lead`: id, customerId, status, stage, priority, source, assignedTo, timestamps.
  - `Customer`: id, name, contactInfo, demographics, preferences.
  - `Policy`: id, customerId, productId, premium, renewalDate, coverage, status.
  - `Activity`: id, customerId/leadId, type, channel, notes, scheduledAt/completedAt.
  - `Recommendation`: id, customerId, productId, reason, createdBy.
  - `Product`: id, summary, benefits, exclusions, scripts, pricingOptions.
  - `CampaignLeadImport`: id, fileMetadata, status, createdBy, processedAt.

- **Storage Strategy**
  - Continue using JSON repositories in `/data/*.json` for seed data and tests.
  - Add repository interfaces per entity; potential to swap for database via environment-driven configuration.
  - Implement basic dedupe by hashing (customer name + phone/email) on lead creation.

## 7. Key Flows
1. **Agent Login** → Auth API verifies credentials → session cookie + CSRF token → dashboard load fetches metrics.
2. **View Customer Profile** → client fetches `/api/customers/{id}` → render sections, open product modal for recommendation insights.
3. **Lead Progression** → agent updates status via `/api/leads/{id}` → service logs activity, triggers next-step reminders.
4. **Chatbot Query** → request to `/api/chatbot/search` → service searches customers/leads (fuzzy match) and returns enriched context.
5. **Admin Lead Assignment** → admin updates round-robin config → stored in settings repository → future lead imports use strategy to assign agents.

## 8. Cross-Cutting Concerns
- **Security**: maintain strict CSP, HSTS, CSRF enforcement; extend permission matrices for new routes.
- **Rate Limiting**: apply `withRateLimit` to login, chatbot, and import endpoints.
- **Validation**: extend `InputValidator` with schemas for leads, customers, admin actions.
- **Auditing**: log security events (session creation, permission failures) via existing security module hooks.
- **Internationalization**: design data models to accommodate localized currency/label strings; postpone full i18n until post-MVP.

## 9. Deployment & Operations
- **Environments**: Dev (local Turbopack), Staging (Vercel preview or container), Production (Vercel/Cloud Run).
- **CI/CD**: Git-based workflow with automated lint, type-check, Jest suites; optional Playwright visual regression later.
- **Config Management**: `.env` for secrets (JWT, base URL), environment-specific JSON data overrides.
- **Monitoring**: Integrate Vercel analytics or add lightweight logging to console/Sentry (future).

## 10. Roadmap & Future Enhancements
1. Replace JSON repositories with relational DB (PostgreSQL) via Prisma or Drizzle ORM.
2. Integrate real analytics/BI (Highcharts/Looker) for dynamic dashboards.
3. Expand chatbot with NLP or external LLM integration and FAQ knowledge base.
4. Add workflow automation (task assignments, reminders) with background jobs.
5. Implement granular audit trails and export capabilities for compliance.

