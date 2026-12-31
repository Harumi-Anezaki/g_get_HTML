# SPEC（仕様書）

`script.user.js`（version `0.4`）から事実ベースで抽出した現行仕様。

## 1. 基本情報

| 項目 | 値 |
|---|---|
| スクリプト名 | `g_get_HTML` |
| バージョン | `0.4` |
| 対象 URL（`@match`） | `*://*/*` |
| 使用権限（`@grant`） | `GM_registerMenuCommand`、`GM_setClipboard` |
| 外部通信（`@connect`） | なし |
| 永続設定（`GM_setValue` 等） | なし |

## 2. 機能一覧

| 機能 | 内容 |
|---|---|
| メニュー起動 | Tampermonkey の拡張機能メニューに「`▶ ページ全体のHTMLを取得`」を登録し、クリックで `startScraping()` を実行する。 |
| 段階的スクロール | 開始時に `alert` で通知したうえで、`800px` ずつ下方向にスクロールし、毎回 `1000ms` 待機して遅延読み込み要素を描画させる。`window.scrollY` が `5` 回連続で変化しなくなるまで繰り返す。 |
| HTML 取得と自動コピー | スクロール終了後、`document.documentElement.outerHTML` を取得し、`GM_setClipboard(finalHtml, "text")` でクリップボードへ自動コピーする。 |
| 結果オーバーレイ表示 | 画面の `90% × 90%` を覆うオーバーレイ（`z-index: 2147483647`）を表示し、取得した HTML を読み書き可能な `<textarea>` に表示する。表示から `100ms` 後に全選択・フォーカスする。 |
| テキストエリア操作 | `<textarea>` をクリックすると全選択される。 |
| 再コピーボタン | 「`全選択してコピー`」ボタンで全選択および `GM_setClipboard` によるコピーを行い、ボタン文言を 2 秒間「`コピーしました！`」に変更する。 |
| 閉じるボタン | 「`閉じる`」ボタンでオーバーレイを `document.body` から削除する。 |

## 3. 実行パラメータ（現状の固定値）

| パラメータ | 値 | 場所 |
|---|---|---|
| 1回のスクロール量 | `800` px | `startScraping()` 内 `window.scrollBy(0, 800)` |
| 待機時間 | `1000` ms | `startScraping()` 内 `setTimeout(resolve, 1000)` |
| 停止判定リトライ上限 | `5` 回 | `startScraping()` 内 `maxRetries` |
| 初期全選択の遅延 | `100` ms | `showResultInPage()` 内 `setTimeout(..., 100)` |
| コピー完了表示時間 | `2000` ms | `showResultInPage()` 内 `copyBtn.onclick` |

## 4. 既知の制約
- `window.scrollY` の変化で最下部判定を行うため、内部スクロールコンテナ（`overflow: auto` 等）のみでスクロールするページでは途中で停止する場合がある。
- 取得開始時の `alert()` をユーザーが閉じるまでスクロールは開始しない。
- API キーや外部サーバー送信は使用しない。
