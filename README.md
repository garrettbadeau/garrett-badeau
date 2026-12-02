# garrett-badeau

Live at **https://garrettbadeau.com**

Personal site for Garrett Badeau, who helps Vermont and New Hampshire
businesses find, evaluate, and build technology solutions.

Built with Next.js (static export), React, Tailwind CSS 4, and TypeScript.

## Requirements

Node.js 26 (see `.nvmrc`; `nvm use` picks it up).

## Development

```bash
npm ci
npm run dev        # http://localhost:3000
```

Site copy for the services, "working together" list, and case studies lives in
`app/content.ts`.

## Checks

```bash
npm run format:check   # or `npm run format` to fix
npm run lint
npm run build
```

CI (`.github/workflows/ci.yml`) runs the same checks on pushes to `main` and pull requests.

## Build and preview

`next build` exports a static site to `out/`.

```bash
npm run build
npm run preview    # serves out/
```

## Deploy

Hosted on Firebase Hosting (project in `.firebaserc`, config in `firebase.json`).

```bash
npm run build
npx firebase-tools deploy --only hosting
```

## License

The source code is released under the [MIT License](LICENSE). The photo, logos,
and site copy are not covered by it; all rights reserved.
