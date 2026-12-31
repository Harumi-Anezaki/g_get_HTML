# AGENTS.md

## Project Core（地図と絶対制約）

- **プロジェクト概要**：`g_get_HTML` — ページを徐々にスクロールして遅延読み込み要素を読み込ませた後、ページ全体の HTML（`document.documentElement.outerHTML`）をクリップボードへ自動コピーし、ページ内オーバーレイで確認・再コピーできるユーザースクリプト。
- **種別**：Tampermonkey スクリプト（単一 `.user.js`）

### ディレクトリ構成
```text
g_get_HTML/
├─ script.user.js    # 本体スクリプト（Tampermonkey ユーザースクリプト）
├─ AGENTS.md         # 本ファイル（AI エージェント共通規約）
├─ README.md         # 英語 README
├─ README.ja.md      # 日本語 README
├─ README.zh-CN.md   # 中国語（簡体字）README
├─ .gitignore        # Git 除外設定
└─ docs/
   ├─ SPEC.md        # 機能・操作仕様
   ├─ DECISIONS.md   # 設計判断・Non-Goals・技術負債バックログ
   ├─ demo/          # README のデモ録画の手順と見本のページ
   ├─ images/        # README に載せる録画（demo.gif）
   └─ VERIFY.md      # 変更後の動作確認・検査手順
```

### 詳しいドキュメントの参照先
- 仕様：`docs/SPEC.md`
- 設計判断・Non-Goals：`docs/DECISIONS.md`
- 動作確認：`docs/VERIFY.md`

### 絶対禁止事項
- APIキー・トークン・パスワードなどの秘密情報を直書きしない。
- PC 固有の絶対パス（`C:\Users\...` 等）を追跡対象ファイルに書かない。
- `docs/DECISIONS.md` の Non-Goals に記載された機能を再実装しない。
- リポジトリ内に `.agents/` や `.agents/hooks.json` を作らない（公開クリーン構成を維持）。
- 外部通信を追加する場合は、必ず `@connect` に具体的なドメインを明示する。

## Coding & UI Conventions（実装規約）

既存 `script.user.js` の多数派パターンを基準として固定する。

- **スコープとモード**：IIFE `(function () { 'use strict'; ... })();` で囲む。
- **命名規則**：
  - 関数名はキャメルケース（例：`startScraping`、`showResultInPage`）。
  - ローカル変数・定数はキャメルケース（例：`previousScrollY`、`maxRetries`）。
  - UI 文言・コメントは日本語で記述する。
- **状態管理の正本**：永続ストレージは不使用。スクロール状態は `startScraping()` 内のローカル変数のみで保持する。
- **UI のトーン**：
  - インラインの `style.cssText` でスタイルを指定し、外部 CSS に依存しない。
  - オーバーレイは `position: fixed`、`z-index: 2147483647` で最前面に表示する。
  - 配色は既存のニュートラル＋アクションカラー（背景 `#f9fafb`、コピー `#10b981`、閉じる `#4f46e5`）を踏襲する。
- **ファイル構成**：単一 `.user.js` で完結させる。機能追加時は論理セクション（メタデータ／スクロール取得／UI表示／メニュー登録）を崩さない。
- **外れ値メモ（現状）**：
  - コメント内に「`【新機能】`」の表記が残っている（`cleanup_and_split` 時に整理候補）。
  - スクロール幅（`800`）・待機時間（`1000` ms）・リトライ上限（`5`）がハードコードされている。
