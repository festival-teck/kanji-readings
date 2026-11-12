# Kanji Readings Quiz: デプロイ手順

1. `dist/` の中身を、新しいGitHubリポジトリ（例: festival-teck/kanji-readings）のルートにpush
2. GitHub Pages を有効化し、Cloudflareで `kanji.labfond.com`（別名にする場合は下記）をCNAME設定
3. Search Console に sitemap（`https://kanjireadings.labfond.com/sitemap.xml`）を送信
4. labfond-hub の index.html にツールカードを追加

## ドメインを変える場合
`SITE_URL=https://xxx.labfond.com python3 build.py && python3 post.py`（`python3 -m http.server 8765 -d dist` を起動した状態で）

## 内容を直す場合
元データは `yomikata.html`（読み・文・解説すべて）。直したら上のコマンドで dist を再生成。
