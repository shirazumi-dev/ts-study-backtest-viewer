# ts-study-backtest-viewer

自動売買 Bot のバックテスト結果を、表とグラフで確認するための小さな Web アプリです。
TypeScript と React の学習のために作りました。

![画面](docs/screenshot.png)

## できること
- 取引履歴の一覧（日時・銘柄・売買・数量・価格・売買代金・手数料・損益）
- 合計損益と勝率のまとめ
- 累積損益の推移のグラフ

## 使っている技術
| 分類 | 技術 |
|---|---|
| 言語 | TypeScript（`strict`、`any` を使わない） |
| 画面 | React 19、Recharts |
| ビルド | Vite |
| テスト | Vitest |
| 静的解析 | ESLint、Prettier |

## 動かし方
Node.js 22 以上が必要です。

```bash
npm install
npm run dev     # 開発サーバー（http://localhost:5173）
npm test        # テスト
npm run build   # 本番用のビルド
```

## 構成
```
src/
├── App.tsx            画面の組み立て
├── type.ts            取引の型
├── lib/
│   ├── trades.ts      データの検証（型ガード）・集計・グラフ用の変換
│   ├── trades.test.ts 上のテスト
│   └── format.ts      日付・金額の表示
├── components/        まとめ・グラフ・表の部品
└── data/trades.json   ダミーの取引データ
```

## 工夫したところ
- **読み込んだデータを型ガードで確かめる**：JSON は中身の型が保証されないため、`unknown` で受け取り、`isTrade` で項目ごとに確かめてから使っています
- **計算と画面を分ける**：集計とグラフ用の変換は `lib/` の関数にまとめ、画面の部品は受け取る値を `Props` の型で決めています
- **計算をテストで確かめる**：勝率は決済した取引だけで数える、空のデータでも 0 を返す、などをテストしています

## 学習の記録
詰まったところと直し方は [docs/学習メモ.md](docs/学習メモ.md) にまとめています。
開発には AI（Claude Code）を使い、答えを聞く前にヒントをもらって自分で直す進め方をしています。

## データについて
`src/data/trades.json` はダミーデータです。実際の取引データ・売買戦略・API キーは含みません。
