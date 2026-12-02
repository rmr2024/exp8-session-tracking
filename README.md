# HTTP Session Tracking

A Node.js HTTP server that tracks each visitor with a session cookie. It counts visits and records recent page history per session, using only the built-in `http` and `crypto` modules plus the `cookie` package.

## Features

- Random 128-bit session IDs from `crypto.randomBytes`.
- `HttpOnly` session cookie.
- Per-session visit counter and history of the last five requests.
- In-memory session store.

## Technology

Node.js, `cookie` package

## Prerequisites

Node.js 18 or later, with npm

## Getting started

```bash
npm install
node server.js
```

Open `http://localhost:3000` and refresh the page to see the visit count increase.

## Project structure

| Path | Description |
|---|---|
| `server.js` | HTTP server and session handling |
| `package.json` | Dependencies |

## Context

Experiment 8 of the web technologies laboratory course.
