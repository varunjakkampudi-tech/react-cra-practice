# React Training Lab

A minimal React lab for tracing how a component reaches the browser. The current screen displays **Working**. There is no backend, fetch request, user data, client routing, or persistence. Create React App (CRA) provides the existing build and test tooling; this is not a production starter or a deployed service.

## Quick start

Use Node.js 22 and npm from the repository root. The [CI workflow](.github/workflows/ci.yml) also verifies Node.js 20.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm start
```

Open [localhost:3000](http://localhost:3000), or use the URL the server prints if that port is occupied. You should see **Working**.

## Browser rendering path

![HTML root → browser entry → Strict Mode and App → Working; the entry imports global CSS, and the test renders App separately.](docs/rendering-flow.svg)

| Source | Responsibility |
| --- | --- |
| [HTML template](public/index.html) | Supplies the mount element and page metadata. |
| [Browser entry](src/index.js) | Imports global CSS, creates the root and wraps the component in React Strict Mode. |
| [App component](src/App.js) | Produces the visible status text without external input. |
| [Component test](src/App.test.js) | Renders the component on its own and checks its visible text. |
| [Mount test](src/index.test.js) | Starts the real browser entry in the test DOM using the committed HTML template. |

## Verify a change

```sh
CI=true npm test -- --watchAll=false
CI=true npm run build
```

In PowerShell, run `$env:CI = 'true'` first, then run the two `npm` commands without the `CI=true` prefix. The same test and build run on pull requests targeting `develop` and pushes to it. A successful build produces the static `build/` directory; it does not publish it.

To check the browser rendering path, open the local development URL and confirm that **Working** loads from the mounted app. The automated mount test checks the template-to-entry wiring, but only a browser exercise checks the built bundle, the served assets, and the no-JavaScript fallback. For the negative case, disable JavaScript in the browser and reload. The HTML template should show “Enable JavaScript to run this React training lab.” instead of the React status. Re-enable JavaScript and reload to see **Working** again.

## First exercise

Extract the paragraph into a separate component, pass the message as a prop, then add a second test with a different message. Leave the default screen unchanged. This separates component reuse from the browser mounting lifecycle without introducing routing or new dependencies.
