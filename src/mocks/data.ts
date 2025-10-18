import type { Blog, Category } from "@libs/microcms";

// モック用のカテゴリデータ
export const mockCategories: Category[] = [
  {
    id: "javascript",
    name: "JavaScript",
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z",
    publishedAt: "2024-01-01T00:00:00.000Z",
    revisedAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: "typescript",
    name: "TypeScript",
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z",
    publishedAt: "2024-01-01T00:00:00.000Z",
    revisedAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: "astro",
    name: "Astro",
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z",
    publishedAt: "2024-01-01T00:00:00.000Z",
    revisedAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: "web-development",
    name: "Web開発",
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z",
    publishedAt: "2024-01-01T00:00:00.000Z",
    revisedAt: "2024-01-01T00:00:00.000Z",
  },
];

// モック用のブログデータ
export const mockBlogs: Blog[] = [
  {
    id: "blog-001",
    title: "Astroで始める高速Webサイト開発",
    description:
      "Astroフレームワークを使用した高速なWebサイトの構築方法を解説します。ゼロJavaScriptから始める新しい開発体験を体感しましょう。",
    content: `
# Astroとは？

Astroは、高速なWebサイトを構築するための最新のフレームワークです。

## 特徴

- **ゼロJavaScript**: デフォルトでJavaScriptを送信しない
- **コンポーネントアイランド**: 必要な部分だけインタラクティブに
- **フレームワーク非依存**: React、Vue、Svelteなどを混在可能

## 始め方

\`\`\`bash
npm create astro@latest
\`\`\`

これで簡単にAstroプロジェクトを始められます！
    `,
    category: [mockCategories[2], mockCategories[3]], // Astro, Web開発
    thumbnail: {
      url: "/assets/images/noimg.png",
      height: 630,
      width: 1200,
    },
    createdAt: "2024-10-15T09:00:00.000Z",
    updatedAt: "2024-10-15T09:00:00.000Z",
    publishedAt: "2024-10-15T09:00:00.000Z",
    revisedAt: "2024-10-15T09:00:00.000Z",
  },
  {
    id: "blog-002",
    title: "TypeScriptの型安全性を最大限活用する",
    description:
      "TypeScriptの強力な型システムを活用して、バグの少ない保守性の高いコードを書く方法を紹介します。",
    content: `
# TypeScriptで型安全なコードを書こう

TypeScriptを使うことで、開発時にバグを検出できます。

## 基本的な型定義

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
}

function getUser(id: string): User {
  // ...
}
\`\`\`

## ジェネリクスの活用

ジェネリクスを使うことで、再利用可能な型安全な関数を作成できます。

\`\`\`typescript
function getArray<T>(items: T[]): T[] {
  return items;
}
\`\`\`
    `,
    category: [mockCategories[1], mockCategories[3]], // TypeScript, Web開発
    thumbnail: {
      url: "/assets/images/noimg.png",
      height: 630,
      width: 1200,
    },
    createdAt: "2024-10-14T10:30:00.000Z",
    updatedAt: "2024-10-14T10:30:00.000Z",
    publishedAt: "2024-10-14T10:30:00.000Z",
    revisedAt: "2024-10-14T10:30:00.000Z",
  },
  {
    id: "blog-003",
    title: "モダンJavaScriptの便利な機能10選",
    description:
      "ES2015以降に追加されたJavaScriptの便利な機能をまとめました。日々の開発に役立つテクニックを紹介します。",
    content: `
# モダンJavaScriptを使いこなそう

最新のJavaScript機能を使って、より読みやすく保守性の高いコードを書きましょう。

## 1. 分割代入

\`\`\`javascript
const { name, age } = user;
const [first, second] = array;
\`\`\`

## 2. スプレッド構文

\`\`\`javascript
const newArray = [...oldArray, newItem];
const newObject = { ...oldObject, newProp: value };
\`\`\`

## 3. Optional Chaining

\`\`\`javascript
const value = obj?.prop?.nested?.value;
\`\`\`

## 4. Nullish Coalescing

\`\`\`javascript
const value = userInput ?? defaultValue;
\`\`\`

これらの機能を活用することで、より簡潔で安全なコードが書けます！
    `,
    category: [mockCategories[0], mockCategories[3]], // JavaScript, Web開発
    thumbnail: {
      url: "/assets/images/noimg.png",
      height: 630,
      width: 1200,
    },
    createdAt: "2024-10-13T14:00:00.000Z",
    updatedAt: "2024-10-13T14:00:00.000Z",
    publishedAt: "2024-10-13T14:00:00.000Z",
    revisedAt: "2024-10-13T14:00:00.000Z",
  },
  {
    id: "blog-004",
    title: "Tailwind CSSで効率的にスタイリング",
    description:
      "ユーティリティファーストのCSSフレームワークTailwind CSSを使った効率的なスタイリング方法を解説します。",
    content: `
# Tailwind CSSでスピーディーな開発

Tailwind CSSを使えば、HTMLから離れることなくスタイリングができます。

## 基本的な使い方

\`\`\`html
<div class="flex items-center justify-center p-4 bg-blue-500 text-white rounded-lg shadow-md">
  Hello Tailwind!
</div>
\`\`\`

## カスタマイズ

tailwind.config.jsでテーマをカスタマイズできます。

\`\`\`javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#3490dc',
      },
    },
  },
};
\`\`\`

## メリット

- 高速な開発
- 一貫したデザイン
- レスポンシブ対応が簡単
    `,
    category: [mockCategories[3]], // Web開発
    thumbnail: {
      url: "/assets/images/noimg.png",
      height: 630,
      width: 1200,
    },
    createdAt: "2024-10-12T11:00:00.000Z",
    updatedAt: "2024-10-12T11:00:00.000Z",
    publishedAt: "2024-10-12T11:00:00.000Z",
    revisedAt: "2024-10-12T11:00:00.000Z",
  },
  {
    id: "blog-005",
    title: "microCMSでヘッドレスCMSを始めよう",
    description:
      "日本製のヘッドレスCMS「microCMS」の使い方と、Jamstackアーキテクチャでの活用方法を紹介します。",
    content: `
# microCMSとは？

microCMSは、日本製のヘッドレスCMSサービスです。

## 特徴

- **使いやすいUI**: 直感的な管理画面
- **高速なAPI**: 高速なコンテンツ配信
- **柔軟なスキーマ**: 自由にAPIを設計
- **日本語サポート**: 日本語でのサポート

## 基本的な使い方

\`\`\`javascript
import { createClient } from 'microcms-js-sdk';

const client = createClient({
  serviceDomain: 'your-domain',
  apiKey: 'your-api-key',
});

const data = await client.get({
  endpoint: 'blog',
});
\`\`\`

## Astroとの連携

AstroとmicroCMSを組み合わせることで、高速なブログを簡単に構築できます！
    `,
    category: [mockCategories[3]], // Web開発
    thumbnail: {
      url: "/assets/images/noimg.png",
      height: 630,
      width: 1200,
    },
    createdAt: "2024-10-11T16:00:00.000Z",
    updatedAt: "2024-10-11T16:00:00.000Z",
    publishedAt: "2024-10-11T16:00:00.000Z",
    revisedAt: "2024-10-11T16:00:00.000Z",
  },
];

// ページネーション用のヘルパー関数
export function getMockBlogList(page: number = 1, limit: number = 10) {
  const offset = (page - 1) * limit;
  const contents = mockBlogs.slice(offset, offset + limit);
  
  return {
    contents,
    totalCount: mockBlogs.length,
    offset,
    limit,
  };
}

// カテゴリ別のブログ取得
export function getMockBlogsByCategory(categoryId: string, page: number = 1, limit: number = 10) {
  const filtered = mockBlogs.filter(blog => 
    blog.category.some(cat => cat.id === categoryId)
  );
  
  const offset = (page - 1) * limit;
  const contents = filtered.slice(offset, offset + limit);
  
  return {
    contents,
    totalCount: filtered.length,
    offset,
    limit,
  };
}

// カテゴリリスト取得
export function getMockCategoryList() {
  return {
    contents: mockCategories,
    totalCount: mockCategories.length,
    offset: 0,
    limit: mockCategories.length,
  };
}

// 設定データ
export const mockSettings = {
  title: "My Awesome Blog (Mock)",
  description: "Astro + microCMS で作るシンプルなブログ（開発環境）",
  about: `
# このブログについて

これはモックデータを使用した開発環境です。

## 使用技術

- Astro
- TypeScript
- Tailwind CSS
- microCMS (本番環境のみ)

本番環境では実際のmicroCMS APIからデータを取得します。
  `.trim(),
};
