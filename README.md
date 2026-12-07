# SHIKI™ VPM Repository

このリポジトリを GitHub Pages の `master` ブランチのルートから公開します。

- `vpm.json`: VCC と ALCOM（vrc-get）が読むパッケージ一覧。ページの見た目を変更するときは編集しません。
- `index.html`: インストール案内、Avatar Transmute の紹介、`vpm.json` から読み込むパッケージ一覧。
- `assets/css/vpm.css`: ページの見た目。色・余白・角丸・文字サイズは SHIKI Avatar Tools Framework の `Editor/Styles/shiki-tokens.uss` と Avatar Transmute の UI モック（`Plans/ui_mockup~/index.html`）に合わせています。トークンを変えたときはこちらも揃えてください。
- `assets/js/vpm.js`: このページ固有の文言（5 言語）とパッケージ一覧の表示。
- `assets/js/script.js`, `assets/js/extra.js`: 言語・テーマの切替と共通の文言（旧ホームページと共通）。
- `assets/svg/`: favicon など。

インストールリンクと手動登録 URL は `vpm.json` を指しています。
