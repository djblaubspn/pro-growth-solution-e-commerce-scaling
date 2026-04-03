# Pro Growth Solution

[![[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/djblaubspn/pro-growth-solution-e-commerce-scaling)]](https://deploy.workers.cloudflare.com/?url=${repositoryUrl})

A professional full-stack application powered by Cloudflare Workers, featuring a reactive frontend with modern UI components and backend Durable Objects for scalable, stateful data management. This template demonstrates a real-world chat application with users, chat boards, and messaging, built for performance and ease of deployment.

## Key Features

- **Serverless Backend**: Cloudflare Workers with Hono routing and Durable Objects for entities (Users, Chats, Messages).
- **Reactive Frontend**: React 18 with TypeScript, TanStack Query for data fetching, and React Router.
- **Modern UI**: Shadcn/UI components, Tailwind CSS with custom animations and themes (light/dark mode).
- **State Management**: Indexed entities with automatic seeding, pagination, CRUD operations, and concurrent-safe mutations.
- **Developer Experience**: Hot reload, error reporting, theme toggle, and mobile-responsive design.
- **Production-Ready**: CORS, logging, health checks, client error reporting, and SPA asset handling.
- **Type-Safe**: Shared types between frontend and worker, full TypeScript support.

## Technology Stack

- **Backend**: Cloudflare Workers, Hono, Durable Objects, SQLite (via DO storage)
- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Shadcn/UI, Lucide Icons
- **Data & State**: TanStack Query, Zustand, React Hook Form, Zod
- **UI/UX**: Framer Motion, Sonner (toasts), Sidebar layout
- **Dev Tools**: Bun (package manager), Wrangler, ESLint, Prettier
- **Libraries**: Immer, Date-fns, Recharts, Vaul, Cmdk

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) (recommended package manager)
- [Cloudflare Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/)
- Node.js (for some dev deps, but Bun handles everything)

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd pro-growth-solution-edydsmqh005bp5srxrbvf
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. (Optional) Generate Worker types:
   ```bash
   bun run cf-typegen
   ```

### Development

1. Start the development server:
   ```bash
   bun run dev
   ```
   - Opens at `http://localhost:3000` (or `$PORT`)
   - Worker APIs available at `/api/*`

2. Explore the demo:
   - Visit `/` for the home page
   - APIs: `/api/users`, `/api/chats`, `/api/chats/:id/messages` (see `worker/user-routes.ts` for endpoints)

3. Customize:
   - **Frontend**: Edit `src/pages/HomePage.tsx`, add routes in `src/main.tsx`
   - **Backend**: Extend entities in `worker/entities.ts`, add routes in `worker/user-routes.ts`
   - **UI**: Use Shadcn components from `@/components/ui/*`
   - **Shared Types**: Update `shared/types.ts`

### Build for Production

```bash
bun run build
```

Outputs static assets to `dist/`.

## Usage Examples

### Frontend API Calls (using `api-client.ts`)

```ts
import { api } from '@/lib/api-client';

// List users
const users = await api<{ items: User[]; next: string | null }>('/api/users');

// Create chat
const chat = await api<Chat>('/api/chats', {
  method: 'POST',
  body: JSON.stringify({ title: 'New Chat' })
});

// Send message
const message = await api<ChatMessage>('/api/chats/c1/messages', {
  method: 'POST',
  body: JSON.stringify({ userId: 'u1', text: 'Hello!' })
});
```

### Backend Entities (Durable Objects)

Extend `worker/entities.ts`:

```ts
export class MyEntity extends IndexedEntity<MyState> {
  static readonly entityName = 'myentity';
  static readonly indexName = 'myentities';
  static readonly initialState: MyState = { id: '', data: '' };
}
```

Use in routes: `new MyEntity(env, id).method()`.

## Deployment

Deploy to Cloudflare Workers in one command:

```bash
bun run deploy
```

### Manual Steps (if needed)

1. Login to Cloudflare:
   ```bash
   npx wrangler login
   ```

2. Configure secrets (optional):
   ```bash
   npx wrangler secret put MY_SECRET
   ```

3. Deploy:
   ```bash
   npx wrangler deploy
   ```

4. Preview production build:
   ```bash
   bun run preview
   ```

Your app will be live at `https://your-project.your-account.workers.dev`.

[![[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/djblaubspn/pro-growth-solution-e-commerce-scaling)]](https://deploy.workers.cloudflare.com/?url=${repositoryUrl})

## Project Structure

```
├── shared/          # Shared types & mock data
├── src/             # React frontend (Vite)
├── worker/          # Cloudflare Worker backend
├── tailwind.config.js # Styling
└── wrangler.jsonc   # Deployment config
```

## Extending the App

- **New Entities**: Extend `IndexedEntity` in `worker/entities.ts`, add routes in `user-routes.ts`.
- **Pages**: Add to `src/main.tsx` router, create in `src/pages/`.
- **Components**: Use Shadcn (`npx shadcn-ui@latest add <component>`).
- **Themes**: Toggle via `useTheme()` hook.

## Troubleshooting

- **Worker types**: Run `bun run cf-typegen`.
- **CORS issues**: Configured for `*` on `/api/*`.
- **Durable Objects**: Auto-migrates via `wrangler.jsonc`.
- **Errors**: Check console; client errors reported to `/api/client-errors`.

## Contributing

1. Fork & clone
2. `bun install`
3. Create feature branch
4. `bun run lint`
5. Submit PR

## License

MIT. See [LICENSE](LICENSE) for details.

---

Built with ❤️ for Cloudflare Workers. Questions? [Cloudflare Docs](https://developers.cloudflare.com/workers/)