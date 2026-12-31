[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

# g_get_HTML

一个 Tampermonkey 用户脚本，可逐步向下滚动页面以触发延迟加载元素，并在完成后自动将完整 HTML 复制到剪贴板。

<!-- readme-demo:demo:start -->

![滚动示例页面加载全部内容后，显示并复制完整 HTML](docs/images/demo.gif)

*在示例页面上录制。*

<!-- readme-demo:demo:end -->

## 主要功能
- 通过 Tampermonkey 菜单一键启动
- 每次向下滚动 800px、间隔 1 秒，直到连续 5 次滚动位置不再变化
- 完成后自动将 `document.documentElement.outerHTML` 复制到剪贴板
- 在页面内浮层的 `<textarea>` 中显示结果，支持全选和重新复制

## 环境要求
- 已安装 Tampermonkey 扩展的浏览器

## 安装步骤
1. 打开 Tampermonkey 管理面板
2. 新建脚本，粘贴 `script.user.js` 的内容并保存
3. 重新加载目标网页

## 使用方法
1. 打开需要获取 HTML 的网页
2. 在浏览器 Tampermonkey 扩展菜单中点击 `▶ ページ全体のHTMLを取得`
3. 关闭开始提示弹窗，等待完成期间不要操作页面
4. 完成后 HTML 会自动复制到剪贴板，并弹出预览浮层
5. 如有需要，可点击 `全選択してコピー` 重新复制，点击 `閉じる` 关闭浮层

## 匹配网站（`@match`）
- `*://*/*`（所有 HTTP / HTTPS 页面）

## 权限说明（`@grant` / `@connect`）
- `@grant GM_registerMenuCommand`：用于在 Tampermonkey 扩展菜单中添加启动项
- `@grant GM_setClipboard`：用于可靠地将获取到的 HTML 复制到剪贴板
- `@connect`：无（不使用外部网络请求或 API 密钥）

## 注意事项与限制
- 关闭开始提示弹窗后才会开始滚动。
- 到底判定依赖 `window.scrollY`，仅使用内部独立滚动容器的页面可能会提前停止。
- 较大的页面在浮层渲染或复制时可能需要一定时间。
