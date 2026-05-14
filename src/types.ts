/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Category = 'Tất cả' | 'Thời sự' | 'Công nghệ' | 'Kinh doanh' | 'Giải trí' | 'Thể thao';
export type View = 'home' | 'trending' | 'video' | 'podcast';

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  author: string;
  publishedAt: string;
  imageUrl: string;
  readTime: string;
  trending?: boolean;
}
