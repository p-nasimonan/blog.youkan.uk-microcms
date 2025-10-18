import type {
  MicroCMSQueries,
  MicroCMSListContent,
  MicroCMSImage,
} from "microcms-js-sdk";
import { createClient } from "microcms-js-sdk";
import {
  mockBlogs,
  mockCategories,
  mockSettings,
  getMockBlogList,
  getMockBlogsByCategory,
  getMockCategoryList,
} from "@mocks/data";

// USE_MOCKフラグ: true = モックデータ使用, false/undefined = 本番API使用
const USE_MOCK = import.meta.env.USE_MOCK === "true";

// モックモードの時はダミークライアントを作成（APIキー不要）
export const client = USE_MOCK
  ? ({} as ReturnType<typeof createClient>) // モック時はダミーオブジェクト
  : createClient({
      serviceDomain: import.meta.env.MICROCMS_SERVICE_DOMAIN || "",
      apiKey: import.meta.env.MICROCMS_API_KEY || "",
    });

export type Blog = {
  title: string;
  description: string;
  content: string;
  category: Category[];
  thumbnail: MicroCMSImage;
} & MicroCMSListContent;

export type Category = {
  name: string;
} & MicroCMSListContent;

export interface Settings {
  title: string;
  description: string;
  about: string;
}

const DEFAULT_SETTINGS: Settings = {
  title: "Set Your Title Here",
  description: "Set Your Description Here",
  about: "Set Your Text Here",
};

export const getBlogList = async (queries?: MicroCMSQueries) => {
  if (USE_MOCK) {
    console.log("🎭 Using MOCK data for blog list");
    // ページネーション対応
    const page = queries?.offset ? Math.floor(queries.offset / (queries.limit || 10)) + 1 : 1;
    const limit = queries?.limit || 10;
    
    // カテゴリフィルター対応
    if (queries?.filters) {
      const categoryMatch = queries.filters.match(/category\[contains\](\w+)/);
      if (categoryMatch) {
        return getMockBlogsByCategory(categoryMatch[1], page, limit);
      }
    }
    
    return getMockBlogList(page, limit);
  }
  return await client.getList<Blog>({ endpoint: "blog", queries });
};

export const getBlogDetail = async (
  contentId: string,
  queries?: MicroCMSQueries
) => {
  if (USE_MOCK) {
    console.log(`🎭 Using MOCK data for blog detail: ${contentId}`);
    const blog = mockBlogs.find((b: Blog) => b.id === contentId);
    if (!blog) {
      throw new Error(`Blog not found: ${contentId}`);
    }
    return blog;
  }
  return await client.getListDetail<Blog>({
    endpoint: "blog",
    contentId,
    queries,
  });
};

export const getCategoryList = async (queries?: MicroCMSQueries) => {
  if (USE_MOCK) {
    console.log("🎭 Using MOCK data for category list");
    return getMockCategoryList();
  }
  return client.getList<Category>({ endpoint: "categories", queries });
};

export const getSettings = async (): Promise<Settings> => {
  if (USE_MOCK) {
    console.log("🎭 Using MOCK data for settings");
    return mockSettings;
  }
  try {
    const data = await client.get({ endpoint: "settings" });
    return data as Settings;
  } catch (error: any) {
    return DEFAULT_SETTINGS;
  }
};
