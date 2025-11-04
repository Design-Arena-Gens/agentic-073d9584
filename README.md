# Agentic Hello

A friendly Next.js greeter that personalizes “hello” messages and keeps a short history of recent introductions.

## Getting Started

### Prerequisites

- Node.js 18.18+ or 20+
- npm 9+

### Installation & Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to use the app. Type a name, receive a greeting, and watch it appear in the history timeline.

### Scripts

- `npm run dev` – start the Next.js dev server.
- `npm run build` – create a production build.
- `npm start` – run the production server.
- `npm run lint` – lint the project with ESLint.
- `npm test` – run component tests with Vitest.

## Testing

Component tests live in `components/__tests__`. Run `npm test` to execute the suite once or `npx vitest` for watch mode.

## Deployment

The app is optimized for Vercel. After building locally, deploy with:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-073d9584
```

Once deployed, verify the production URL:

```bash
curl https://agentic-073d9584.vercel.app
```
