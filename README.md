# TON Design System

Design tokens, a Tailwind CSS v4 theme and ready-made demos for apps on TON.
The npm package is not maintained for now: clone the repo and copy what you need from `registry/`.

## What's inside

- **Theme and tokens** (`package/index.css`): a Tailwind CSS v4 theme. Colours (TON blue, Telegram, orange, black, white), spacing, type and borders are CSS variables; the scale steps use the golden ratio (1.618).
- **Patterns React** (`registry/patterns-react`): a React 19 + Rsbuild page with the tokens, components (Button, Card, Badge, Typography) and patterns, including a Telegram Mini App theme.
- **Apple Studio** (`registry/apple-studio`): macOS and iPhone mockups of Viper Messenger and Viper Browser, plain HTML that runs in the browser.
- **Few dependencies**: no router in the demos (see below).

## Registry

### Patterns (React)

![Patterns React](./docs/images/App.jpeg)

### Apple Studio

A macOS desktop with Viper Browser and Viper Messenger windows,

![macOS desktop](./docs/images/apple-studio-mac-desktop.png)

the same apps as single macOS windows,

![macOS windows](./docs/images/apple-studio-mac-windows.png)

and on iPhone (home screen, Messenger, Browser).

![iPhone](./docs/images/apple-studio-iphone.png)

## No router (security tradeoff)

The demos have no router. `registry/patterns-react` renders one component: one page with the demos. The Apple Studio mockups are plain HTML pages.

Yes, one component in `App` is an anti-pattern for a real app. We chose it on purpose: `react-router` kept getting security advisories (ReDoS in path matching, open redirects, CSRF and XSS bypasses, prototype pollution in its SSR deserializer, 12 Dependabot alerts here at once). A design-system demo needs no URLs, so the dependency was not worth its risk. Fewer dependencies, fewer advisories. If you build a real app on TDS, add the router you trust and keep it updated.

## License

MIT, see [LICENSE.md](./LICENSE.md).
