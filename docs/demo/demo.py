"""README のデモ GIF を録画する時の操作手順（AI エージェントの録画スキルが読む）"""
URL = "https://example.com/articles"
PAGE = "docs/demo/page.html"
USERSCRIPT = "script.user.js"
ACCEPT_DIALOGS = True
ALT = {
    "README.md": "Scrolling a sample page to load everything, then showing and copying its full HTML",
    "README.ja.md": "見本のページを下まで読み込み、HTML 全体を表示してコピーする様子",
    "README.zh-CN.md": "滚动示例页面加载全部内容后，显示并复制完整 HTML",
}


def run(demo):
    demo.wait(0.5)
    demo.menu("ページ全体のHTMLを取得")
    demo.page.wait_for_selector("text=収集完了", timeout=20000)
    demo.wait(1.2)
    demo.click("text=全選択してコピー", after=1)
