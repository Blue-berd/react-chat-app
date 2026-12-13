# WhatsUpp — React Chat App

A responsive chat frontend built with React, React Router, and hooks. The seeded
contacts and starter conversations come from local JSON-style JavaScript data;
conversations and messages persist in `localStorage` between refreshes.

## Run locally

Requires Node.js 18+.

```sh
npm install
npm run dev
```

## Features

- Search existing conversations by contact name.
- Start a conversation from the contact picker or reopen an existing chat.
- Send messages with Enter or the send button.
- Success and validation notifications.
- Responsive sidebar and message view.
- Browser persistence with versioned local storage.

## Structure

```text
src/
  components/   Sidebar, contact picker, avatar, message panel
  context/      Hook-based shared chat state and persistence
  data/         Seed contacts and starter messages
  pages/        Routed chat page
  main.jsx      Router and app entry point
  styles.css    Responsive visual system
```

No Redux is used; the assignment asks for hooks only. `ChatContext` provides the
shared hook-based state while `localStorage` preserves it after refresh.

## Hosting

Build with `npm run build`; the deployable site is written to `dist/`. The
`dist` directory can be hosted on Netlify, Firebase Hosting, or GitHub Pages.

The published demo uses hash-based routes so direct chat links work on static
GitHub Pages hosting.
