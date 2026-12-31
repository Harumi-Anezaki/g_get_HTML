[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

# g_get_HTML

A Tampermonkey userscript that gradually scrolls a page to trigger lazy-loaded elements and automatically copies the full HTML to the clipboard.

<!-- readme-demo:demo:start -->

![Scrolling a sample page to load everything, then showing and copying its full HTML](docs/images/demo.gif)

*Recorded on a sample page.*

<!-- readme-demo:demo:end -->

## Features
- One-click launch from the Tampermonkey menu
- Scrolls down by 800px every 1 second until the scroll position remains unchanged 5 times in a row
- Automatically copies `document.documentElement.outerHTML` to the clipboard upon completion
- Displays the captured HTML in an in-page overlay `<textarea>` with select-all and re-copy controls

## Requirements
- A browser with the Tampermonkey extension installed

## Installation
1. Open the Tampermonkey dashboard
2. Create a new userscript, paste the contents of `script.user.js`, and save it
3. Reload the target page

## Usage
1. Open the web page whose HTML you want to capture
2. Click `▶ ページ全体のHTMLを取得` in the Tampermonkey extension menu
3. Dismiss the start alert dialog and wait without interacting with the page until completion
4. Once finished, the HTML is copied automatically and the preview overlay appears
5. Use `全選択してコピー` to copy again if needed, and click `閉じる` to close the overlay

## Matched Sites (`@match`)
- `*://*/*` (all HTTP / HTTPS pages)

## Permissions (`@grant` / `@connect`)
- `@grant GM_registerMenuCommand`: Adds the launch command to the Tampermonkey extension menu
- `@grant GM_setClipboard`: Reliably copies the captured HTML to the clipboard
- `@connect`: None (no external network requests or API keys are used)

## Notes & Limitations
- Scrolling does not start until the initial alert dialog is dismissed.
- Bottom detection relies on `window.scrollY`, so pages using only internal scroll containers may stop early.
- Very large pages may take noticeable time to render in the overlay or copy to the clipboard.
