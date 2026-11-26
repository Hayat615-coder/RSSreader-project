# Frontpage RSS Reader

Frontpage is an interactive RSS reader interface built with React, TypeScript, Vite, and Tailwind CSS. It provides a polished reading workspace for browsing articles, filtering feeds, searching content, saving stories, and changing the article layout.

> The current app is a frontend demo. Article data is provided locally in the interface, feed additions are validated and added to the in-memory session, and no backend or RSS network parsing is included yet.

## Features

- Browse a curated set of sample articles
- Search across titles, sources, descriptions, and categories
- Filter the article list by:
  - All items
  - Saved articles
  - Category
  - Individual feed
- Switch between **Feed**, **Digest**, and **Discover** sections
- Add a named RSS/Atom URL from the add-feed dialog
- Preview articles in list, grid, or compact layout
- Toggle articles between read and unread
- Save and remove articles
- Sort articles from newest to oldest or oldest to newest
- Mark every visible article as read
- Expand feed categories in the sidebar

## What to Try

1. Start the app and open it at `http://localhost:5173`.
2. Select **All Items**, a category, or a specific feed in the left sidebar.
3. Use the search box to find an article by title, source, or topic.
4. Select the bookmark icon on an article to add it to **Saved**.
5. Change the article layout using the list, grid, or compact buttons.
6. Use **Mark all read** to clear unread indicators.
7. Open **Discover** or **Digest** to change the article collection.
8. Select the `+` button and enter a feed name and a valid HTTP/HTTPS URL.

## Technology

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Project Structure

```text
vite-project/
├── src/
│   ├── Datas/
│   │   └── sample-feeds.json       # Curated feed catalog and edge-case examples
│   ├── RSS/
│   │   ├── RSSHeader.tsx           # Navigation, search, profile, and add-feed dialog
│   │   ├── RSSLeftSidebar.tsx      # Filters, categories, and custom feeds
│   │   ├── RSSContentArea.tsx      # Article filtering, views, and read/save controls
│   │   └── types.ts                # Shared reader types
│   ├── pages/
│   │   └── RSS.tsx                 # Reader state and component composition
│   ├── styles/
│   │   ├── tailwind.css            # Tailwind setup
│   │   └── tokens.css              # Shared design tokens
│   ├── index.css                   # Base document styles
│   └── main.tsx                    # React entry point
├── eslint.config.js
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer

### Installation

From the project directory:

```powershell
npm install
```

### Run the Development Server

```powershell
npm run dev
```

Open `http://localhost:5173` in a browser.

### Create a Production Build

```powershell
npm run build
```

The generated production files are placed in `dist/`.

### Preview the Production Build

```powershell
npm run preview
```

### Run the Linter

```powershell
npm run lint
```

## Data and Current Behavior

The project currently uses:

- Five sample articles in `RSSContentArea.tsx`
- A curated feed catalog in `src/Datas/sample-feeds.json`
- React state for selected sections, feed filters, search, unread items, saved items, and layout mode

Adding a feed:

- Requires a feed name and URL
- Accepts only HTTP or HTTPS URLs
- Prevents duplicate names or URLs
- Keeps the feed in memory until the page is refreshed

Search, saved articles, unread status, sorting, and display preferences are also session-only and reset when the page reloads.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create the production build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Planned Enhancements

The interface is ready for the following production features:

- Real RSS and Atom feed fetching
- CORS-safe server-side or edge-feed proxying
- Feed refresh scheduling
- Persistent subscriptions and reader preferences
- Read-item and bookmark persistence
- Pagination or virtualized article lists
- Article detail views
- Authentication and multi-device synchronization
- Loading, empty, and feed-error states from live data

## Troubleshooting

### The site does not open

Confirm that the development server is running and visit the URL shown in the terminal, usually `http://localhost:5173`.

### Dependencies fail to install

Delete `node_modules` and `package-lock.json`, then reinstall:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

> Only run the cleanup commands in the project directory.

### A feed is not loading

The add-feed dialog currently validates the URL and adds the feed to the interface state only. It does not fetch or parse live RSS/Atom data yet.
