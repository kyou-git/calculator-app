# プロジェクトタイトル

電卓アプリ

---

## プロジェクト概要

React + Vite + Tailwind CSS を使ったシンプルな電卓アプリです。  
アイコンには `lucide-react` を使用しています。

---

## セットアップ手順

### 1. プロジェクト作成

```bash
npm create vite@latest calculator-app -- --template react


### 2. 依存関係をインストール

```bash
npm install

### 3. Tailwind CSS をインストール

```bash
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p

### 4. lucide-react をインストール

```bash
npm install lucide-react

---

## 設定ファイル

### tailwind.config.js

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

### src/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

### 実行方法

```bash
npm run dev