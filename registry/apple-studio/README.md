# Apple Studio

<p align="center">
  <strong>Prototype iOS and macOS interfaces on the web.</strong>
</p>

<p align="center">
  An iOS-style app prototype with a size/screenshot workbench, plus macOS and iPhone mockups of Viper Messenger and Viper Browser.
</p>

![Workbench](../../docs/images/apple-studio-workbench.png)

## Contain

- **Workbench** (`src/`): an iOS-style messenger prototype in a resizable device canvas, with presets (iPhone 14, 15 Pro, 16 Pro Max) and a "Make screenshot" PNG export
  - `Messages`: inbox with avatars, unread badges and search
  - `Chat`: message bubbles and composer
  - `Profile`: grouped settings rows
  - mock data in `src/app/data/mockData.ts`
- **Mockups** (`public/mockups/`, served at `/mockups/`): plain HTML, CSS and JS, no build step and no third-party CDNs
  - `mac.html`: a macOS desktop (menu bar, dock, draggable windows); `?open=browser,messenger` opens windows on load
  - `iphone.html`: an iPhone home screen that opens the apps
  - `apps/messenger/index.html?form=mac|iphone`: Viper Messenger (chats, contacts, profile, AI chat)
  - `apps/browser/index.html?form=mac|iphone`: Viper Browser with sample `.ton` pages
  - `frames.css`: a macOS window (`.as-mac`) and an iPhone body (`.as-iphone`) around any iframe
  - `index.html`: preview page with all of the above
  - every page takes `?lang=en|ru|uk|es|pt-br`

### Mockups

![macOS desktop](../../docs/images/apple-studio-mac-desktop.png)

![macOS windows](../../docs/images/apple-studio-mac-windows.png)

![iPhone](../../docs/images/apple-studio-iphone.png)

Use a frame in your own page:

```html
<link rel="stylesheet" href="/mockups/frames.css">
<div class="as-mac" style="--w:1040px;--h:680px;--s:.6">
  <div class="as-mac-bar"><i></i><i></i><i></i><span>Viper Messenger</span></div>
  <iframe src="/mockups/apps/messenger/index.html?form=mac"></iframe>
</div>
<div class="as-iphone" style="--s:.7">
  <iframe src="/mockups/apps/browser/index.html?form=iphone"></iframe>
</div>
```

`--w`/`--h` are the size the page is drawn at, `--s` is the scale. The mockups come from <https://viperfoundation.io/#browser>, see `public/mockups/NOTICE.md`.

## Stack

- `React`
- `Tailwind CSS` v4
- `Motion`
- `lucide-react`
- `TypeScript`, built with `Rsbuild`

No component kit and no router: the screens switch with React state (see the main README).

## Quick Start

```bash
git clone git@github.com:viperfoundation/ton-design-system.git
cd ton-design-system/registry/apple-studio

pnpm install
pnpm dev
# workbench: http://localhost:3000/   mockups: http://localhost:3000/mockups/
```

## Production Preview

```bash
pnpm build
pnpm preview
```
