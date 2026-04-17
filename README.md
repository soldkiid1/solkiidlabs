# MaiksLabs

Personal mod blog for GTA San Andreas Multiplayer (SA-MP). Browse and discover custom mods — vehicles, skins, weapons, and more — created by Maiks.

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) with React 19
- **Routing**: TanStack Router (file-based)
- **Styling**: Tailwind CSS 4 with custom animations
- **Content**: [Content Collections](https://www.content-collections.dev/) (type-safe markdown)
- **Forms**: Netlify Forms
- **Deployment**: Netlify

## Features

- Hero section with glitch animation and smooth entrance
- Scroll-triggered mod cards with staggered animation
- Mod detail pages per post
- Suggestion form (powered by Netlify Forms)
- Dark minimal design with cyan accent

## Adding Mods

Create a new `.md` file in `content/posts/` with the following frontmatter:

```md
---
date: 2026-01-01
title: "Nombre del Mod"
summary: "Descripción corta del mod."
categories:
  - Vehículos
image: nombre-imagen.png
---

Contenido del mod en markdown...
```

Place the mod's image in `public/`.

Categories available: `Vehículos`, `Skins`, `Armas`, `Maps`, `General`

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000` (or `http://localhost:8888` via Netlify CLI for full Netlify feature support).

## Build

```bash
npm run build
```
