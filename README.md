# React Training Lab (Create React App)

A small React sandbox for practicing component composition and the browser mounting lifecycle. The current baseline renders a single “Working” message. This is a learning project, not a deployed product or a feature-complete application.

## Run locally

From the repository root, with Node.js and npm available:

```sh
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000) if the development server does not open a browser. The page should display **Working**. If port 3000 is in use, follow the address printed by the development server.

## How the app starts

1. [`public/index.html`](public/index.html) provides the root element.
2. [`src/index.js`](src/index.js) creates the React root, imports [global styles](src/index.css), and renders the app in Strict Mode.
3. [`src/App.js`](src/App.js) contains the current screen. Start here when trying a new component.

## Commands

| Command | Purpose |
| --- | --- |
| `npm start` | Start the development server. |
| `npm run build` | Generate a production-mode bundle in `build/`. This does not deploy it. |
| `npm test` | Start the configured test runner. This guide does not assert that a test suite exists or passes. |

For a first exercise, split the message into its own component, pass the message as a prop, and add a rendering test. Use the existing tooling for the exercise; migrating away from Create React App is a separate change.
