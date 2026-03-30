# Premium Health Check Center

A multilingual, premium medical-concierge website built with Next.js 14. The platform provides international clients with access to high-quality health check services, specialist-reviewed results, and structured content.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Internationalization**: next-intl (EN, CN, FR, DE)
- **Content**: Markdown with gray-matter + remark

## Pages & Routes

| Route | Description |
|-------|-------------|
| `/[locale]` | Home page with hero, advantages, and navigation |
| `/[locale]/hospital` | Hospital introduction with image gallery |
| `/[locale]/experts` | Specialist profiles with credentials |
| `/[locale]/services` | Health screening packages overview |
| `/[locale]/services/[slug]` | Individual service detail pages |

Supported locales: `en` (default), `cn`, `fr`, `de`

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Build

```bash
npm run build
```

## Project Structure

```
content/          # Markdown source files and images
public/content/   # Static image assets served by Next.js
src/
  app/[locale]/   # App Router pages with i18n
  components/     # Shared components (Navigation, Footer)
  i18n/           # Internationalization config
  lib/            # Markdown loading utilities
  messages/       # Translation JSON files (en, cn, fr, de)
```

## Deployment

This project is configured for deployment on **Vercel**:

1. Push to GitHub
2. Connect the repository in the Vercel dashboard
3. Vercel auto-detects Next.js and deploys

No environment variables are required.
