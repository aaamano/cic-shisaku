# CIC職人ジョブ 履歴書作成プロトタイプ（cic-shisaku）

CIC職人ジョブの LINE 施策企画MTG用の試作です。

- **モード1：Web/LIFF単体（PDF作成）**：8ステップで履歴書を入力し、A4縦2枚のPDFをダウンロード
- **モード2：LステップUIデモ（LINE画面）**：LINEトークの中で、事前質問→タグ付与→履歴書作成（LIFF風シート）→PDF完成→求人応募までを体験

サーバー・APIキーは使いません。入力内容はブラウザの中（localStorage）にだけ保存されます。人物・求人はすべて架空です。

公開URL：https://aaamano.github.io/cic-shisaku/

構成・Lステップの設定案は [docs/lstep-architecture-and-setup.md](docs/lstep-architecture-and-setup.md)。

## 使い方（MTG）

1. 上のバーの「サンプル自動入力」で架空の職人（佐藤 健太）のデータが入る
2. 「次へ」で各ステップを確認し、ステップ8でPDFを作成
3. 「LステップUIデモ」に切り替え、リッチメニューの「3分で履歴書作成」から流れを見せる
4. 「MTG解説表示 ON」のとき、PDF作成の直前に「ここから外部連携が必要」の説明が出る
5. 終わったら「入力リセット」

## 手元で動かす

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ に出力
```

## 公開の手順（GitHub Pages）

1. このリポジトリを GitHub に push する
2. GitHub のリポジトリ画面 → Settings → Pages → Source を **GitHub Actions** にする
3. main ブランチに push するたびに `.github/workflows/deploy.yml` がビルドして公開する
4. Actions タブで緑のチェックが付けば公開完了（数分かかる）

`vite.config.ts` は `base: './'`（相対パス）なので、リポジトリ名が変わってもそのまま動きます。

## ファイル構成

```
src/
  App.tsx                      MTGコントロールバー・モード切替・スマホ幅フレーム
  state.tsx                    入力データ（自動保存・サンプル・リセット）
  types.ts                     データの型
  data/masters.ts              資格・職種・例文・モック求人
  data/sample.ts               空データとサンプル人物
  lib/rows.ts                  学歴・職歴の行整形（16行＋6行の繰り越し、「以上」）
  lib/pdf.ts                   html2canvas-pro＋jsPDF で A4 2ページのPDFを作る
  lib/generate.ts              疑似AIの志望動機・本人希望欄の文章づくり
  lib/zip.ts                   郵便番号→住所（zipcloud）
  lib/date.ts / storage.ts     日付・年齢計算、localStorage
  components/pdf/              ResumePage1 / ResumePage2（794×1123px 固定）ほか
  components/wizard/           8ステップのウィザード
  components/line/LineDemo.tsx LINEトーク画面シミュレーター
docs/lstep-architecture-and-setup.md
.github/workflows/deploy.yml
```

## 仕様メモ

- 学歴・職歴：1枚目16行、あふれた17〜22行目は2枚目へ。23行目以降はPDFに入らない（画面で警告）
- 免許・資格：6行（最後に「以上」）。「講習」「教育」を含むものは「修了」、それ以外は「取得」
- 証明写真：選んだ画像を縦4:横3に中央で切り抜いて使う
- PDF化は `html2canvas` 互換の `html2canvas-pro` を使用（日本語フォントで文字が下にずれる問題を避けるため）
- iPhone の Safari や LINE のアプリ内ブラウザでは、ダウンロードの動きが端末によって異なる場合がある
