// ==UserScript==
// @name         g_get_HTML
// @namespace    http://tampermonkey.net/
// @version      0.4
// @description  徐々にスクロールして確実にHTMLを読み込み、完了時に自動でクリップボードへコピーします
// @match        *://*/*
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// ==/UserScript==

(function () {
    'use strict';

    async function startScraping() {
        alert("徐々にスクロールしてデータを収集します。画面を触らずにお待ちください。");

        let previousScrollY = -1;
        let noChangeCount = 0;
        const maxRetries = 5; // 読み込み待ちの猶予

        // 1. 下にスクロールできなくなるまで「徐々に」ループ
        while (noChangeCount < maxRetries) {
            // 一気に下まで行かず、800pxずつスクロールして途中の要素を確実に読み込ませる
            window.scrollBy(0, 800);

            // 1秒待機して画像などのレンダリングを待つ
            await new Promise(resolve => setTimeout(resolve, 1000));

            let currentScrollY = window.scrollY;

            // スクロール位置が変わっているかチェック
            if (previousScrollY === currentScrollY) {
                noChangeCount++;
                console.log(`読込待機中... (${noChangeCount}/${maxRetries})`);
            } else {
                noChangeCount = 0;
                console.log(`スクロール進行中...`);
            }
            previousScrollY = currentScrollY;
        }

        console.log("一番下まで到達しました。HTMLを取得します。");

        // 2. スクロールが完全に終わったら、ページ全体のHTMLを取得
        const finalHtml = document.documentElement.outerHTML;

        // 3. 【新機能】TampermonkeyのAPIを使って、完了した瞬間に強制自動コピー！
        GM_setClipboard(finalHtml, "text");

        // 4. 画面にテキストエリアを表示して視覚的に確認できるようにする
        showResultInPage(finalHtml);
    }

    // コピー用の画面表示関数
    function showResultInPage(html) {
        // 画面全体を覆うオーバーレイ
        const overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed; top:5%; left:5%; width:90%; height:90%; background:#f9fafb; z-index:2147483647; padding:20px; border:2px solid #cbd5e1; box-shadow:0 10px 25px rgba(0,0,0,0.5); border-radius:8px; display:flex; flex-direction:column; box-sizing: border-box;';

        const title = document.createElement('h3');
        title.textContent = `収集完了！ クリップボードに自動コピーされました。`;
        title.style.cssText = 'margin-top:0; color:#1e293b; font-family:sans-serif; font-size: 18px;';

        const textarea = document.createElement('textarea');
        textarea.value = html;
        textarea.style.cssText = 'flex-grow:1; margin-bottom:15px; padding:15px; border:1px solid #94a3b8; border-radius:4px; font-family:monospace; resize:none; font-size:14px; background: white;';

        // 【新機能】テキストエリアをクリックしたら全選択される
        textarea.onclick = () => textarea.select();

        // ボタンを横に並べるためのコンテナ
        const btnContainer = document.createElement('div');
        btnContainer.style.cssText = 'display: flex; gap: 10px; justify-content: flex-end;';

        // 【新機能】全選択→コピーを一度でしてくれるボタン
        const copyBtn = document.createElement('button');
        copyBtn.textContent = '全選択してコピー';
        copyBtn.style.cssText = 'padding:15px 20px; background:#10b981; color:white; border:none; border-radius:4px; cursor:pointer; font-weight:bold; font-size:16px;';
        copyBtn.onclick = () => {
            textarea.select();
            GM_setClipboard(textarea.value, "text"); // 確実なコピー
            copyBtn.textContent = 'コピーしました！';
            setTimeout(() => { copyBtn.textContent = '全選択してコピー'; }, 2000);
        };

        const closeBtn = document.createElement('button');
        closeBtn.textContent = '閉じる';
        closeBtn.style.cssText = 'padding:15px 20px; background:#4f46e5; color:white; border:none; border-radius:4px; cursor:pointer; font-weight:bold; font-size:16px;';
        closeBtn.onclick = () => document.body.removeChild(overlay);

        btnContainer.appendChild(copyBtn);
        btnContainer.appendChild(closeBtn);

        overlay.appendChild(title);
        overlay.appendChild(textarea);
        overlay.appendChild(btnContainer);
        document.body.appendChild(overlay);

        // 【新機能】画面に表示された瞬間に「最初から全選択されている状態」にする
        setTimeout(() => {
            textarea.select();
            textarea.focus();
        }, 100);
    }

    // Tampermonkeyの拡張機能メニューに起動ボタンを登録
    GM_registerMenuCommand('▶ ページ全体のHTMLを取得', startScraping);

})();