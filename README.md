# My Memo App

Next.js + TypeScript で構築されたシンプルなメモ管理アプリケーションです。

## 機能

- メモの追加
- メモの編集（インライン編集）
- メモの削除
- データ永続化（localStorage）

## 技術スタック

- [Next.js](https://nextjs.org) 15.0.3
- [React](https://react.dev) 19 (RC)
- [TypeScript](https://www.typescriptlang.org) 5
- [Tailwind CSS](https://tailwindcss.com) 3.4

## プロジェクト構造

```
src/
├── components/
│   ├── MemoForm.tsx    # メモ追加フォーム
│   └── MemoList.tsx    # メモ一覧表示・編集・削除
├── hooks/
│   └── useMemoStore.ts # メモ状態管理カスタムフック
├── pages/
│   └── index.tsx       # メインページ
├── utils/
│   └── storage.ts      # localStorage操作ユーティリティ
└── types.ts            # 型定義
```

## セットアップ

### 必要条件

- Node.js 18.17 以上

### インストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) をブラウザで開いてアプリを確認できます。

### ビルド

```bash
npm run build
```

### プロダクションサーバーの起動

```bash
npm run start
```

### Lint

```bash
npm run lint
```

## 使い方

1. テキストフィールドにメモを入力
2. 「Add」ボタンをクリックしてメモを追加
3. メモをクリックして内容を編集（フォーカスを外すと保存）
4. 「Delete」ボタンでメモを削除

## ライセンス

MIT
