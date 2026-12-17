[![NPM Version](https://img.shields.io/npm/v/@designervoid/ton-design-system.svg?style=flat&color=blue)](https://www.npmjs.com/package/@designervoid/ton-design-system)

# TON Design System

Design tokens, a Tailwind CSS v4 theme and ready-made demos for apps on TON.
The npm package is [`@designervoid/ton-design-system`](https://www.npmjs.com/package/@designervoid/ton-design-system) (6.0.3): the theme object (`lib/index.js`, types in `lib/index.d.ts`), the Tailwind v4 CSS (`package/index.css`) and a `cli` that copies demos from `registry/`.

## TDS Wiki

[Home](https://github.com/viperfoundation/ton-design-system/wiki)  
[Quick start](https://github.com/viperfoundation/ton-design-system/wiki/Quick-start)  
[dotlottie](https://github.com/viperfoundation/ton-design-system/wiki/dotlottie)  
[yanot-charts](https://github.com/viperfoundation/ton-design-system/wiki/yanot-charts)  
[ton-connect](https://github.com/viperfoundation/ton-design-system/wiki/TON-Connect)

## Highlights

- **Tailwind CSS v4.** Utility-first, atomic classes, fast feedback with `rsbuild`.
- **Design tokens.** Colours, type and spacing as tokens; sizes and spacing follow the golden ratio.
- **Lightweight.** Few dependencies and no router in the demos (see below).
- **Registry.** Ready demos in [`registry/`](./registry/README.md) to copy and edit.
- **CLI.** Copy a demo or a component from the registry: see [Quick start](https://github.com/viperfoundation/ton-design-system/wiki/Quick-start).
- **Apple Studio.** Prototype iOS and macOS interfaces on the web, with Viper Messenger and Viper Browser mockups.

## Registry

| Folder | What it is |
| --- | --- |
| [`registry/patterns-react`](./registry/patterns-react) | TDS foundations and patterns in React: colours, tokens, components, themes (incl. Telegram Mini App) |
| [`registry/apple-studio`](./registry/apple-studio) | iOS-style app prototype with a size/screenshot workbench, plus macOS and iPhone mockups of Viper Messenger and Viper Browser |

### Patterns (React)

![Patterns React](./docs/images/App.jpeg)

### Apple Studio

![Apple Studio workbench](./docs/images/apple-studio-workbench.png)

Mockups (`registry/apple-studio/public/mockups`): a macOS desktop with Viper Browser and Viper Messenger windows,

![macOS desktop](./docs/images/apple-studio-mac-desktop.png)

the same apps as single macOS windows,

![macOS windows](./docs/images/apple-studio-mac-windows.png)

and on iPhone (home screen, Messenger, Browser).

![iPhone](./docs/images/apple-studio-iphone.png)

## No router (security tradeoff)

The demos (`registry/patterns-react`, `registry/apple-studio`) have no router. Each `App` renders one component: one page with the demos, and the iOS mock switches its screens with React state.

Yes, one component in `App` is an anti-pattern for a real app. We chose it on purpose: `react-router` kept getting security advisories (ReDoS in path matching, open redirects, CSRF and XSS bypasses, prototype pollution in its SSR deserializer, 12 Dependabot alerts here at once). A design-system demo needs no URLs, so the dependency was not worth its risk. Fewer dependencies, fewer advisories. If you build a real app on TDS, add the router you trust and keep it updated.

## License

MIT, see [LICENSE.md](./LICENSE.md).
