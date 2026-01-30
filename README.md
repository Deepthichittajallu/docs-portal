# Next.js Documentation Portal

A production-ready documentation portal built with Next.js, Tailwind CSS, and Docker.

## Overview
This project provides a robust solution for managing documentation with versioning, internationalization, and advanced search capabilities.

## Architecture
- **Framework**: Next.js App Router
- **Styling**: Tailwind CSS + `next-themes` for dark mode.
- **Content**: Markdown-based (`_docs/`) parsed server-side.
- **Search**: Client-side full-text search using `flexsearch`.
- **API Docs**: Swagger UI via `swagger-ui-react`.
- **Infrastructure**: Dockerized with multi-stage builds.

## Features
- **Incremental Static Regeneration (ISR)**: Docs are revalidated every 60s.
- **Internationalization (i18n)**: Sub-path routing (`/en`, `/es`, etc.) handled by middleware.
- **Versioning**: Support for multiple documentation versions (`v1`, `v2`).
- **Code Blocks**: Syntax highlighting and copy-to-clipboard functionality.
- **Feedback Widget**: Integrated user feedback mechanism.

## Folder Structure
```
.
├── _docs/                  # Documentation content (Markdown)
│   ├── v1/
│   │   ├── en/
│   │   └── ...
├── app/                    # Next.js App Router
├── components/             # React components
├── lib/                    # Utility logic (docs parsing, i18n)
├── public/                 # Static assets & Locales
│   ├── locales/
│   └── openapi.json
├── Dockerfile              # Docker build instructions
├── docker-compose.yml      # Docker orchestration
└── ...
```

## Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose

### Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run development server:
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`.

### Docker Deployment
Run the application using Docker Compose:
```bash
docker-compose up --build
```
The app will be available at `http://localhost:3000`.

## i18n Strategy
We use Next.js Middleware to detect and redirect users based on `Accept-Language` headers or URL path segments. Content is localized via `_docs/{version}/{lang}` directory structure and `public/locales` for UI strings.

## ISR Explanation
Pages in `app/[lang]/docs/...` use `export const revalidate = 60;` to enable ISR. This allows the site to be statically generated at build time but updated incrementally as content changes without a full rebuild.
