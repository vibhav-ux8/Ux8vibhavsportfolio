import type { CMSStore } from '../lib/cms';
import { canonPosts } from './canonPosts';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  category: string;
  slug: string;
  image: string;
  content?: ContentBlock[];
  published?: boolean;
}

export interface ContentBlock {
  id: string;
  type: 'text' | 'heading' | 'image' | 'audio' | 'video';
  content: string;
  metadata?: {
    level?: number;
    caption?: string;
    alt?: string;
  };
}

// Only written articles belong here. Whatever this list holds is what visitors
// see until the CMS answers, so an entry without a text would appear and vanish.
export const blogPosts: BlogPost[] = [...canonPosts];

export function getAllBlogTags(): string[] {
  const tags = new Set<string>();
  blogPosts.forEach(post => post.tags.forEach(tag => tags.add(tag)));
  return Array.from(tags).sort();
}

export function getAllBlogCategories(): string[] {
  const categories = new Set<string>();
  blogPosts.forEach(post => categories.add(post.category));
  const order = ["LEA & Defence", "DPI & Governance", "IKS & Culture", "Healthcare", "Services", "e-commerce"];
  return Array.from(categories).sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });
}

// Get merged blog posts (original + CMS store edits + new CMS posts)
export function getMergedBlogPosts(cmsStore: CMSStore = {}): BlogPost[] {
  try {
    const cmsPosts: BlogPost[] = cmsStore['cmsBlogPosts'] ?? [];
    const deletedSet = new Set<string>(cmsStore['cmsDeletedBlogPosts'] ?? []);

    if (!cmsPosts.length) {
      return blogPosts.filter(post => !deletedSet.has(post.slug));
    }

    const mergedOriginals = blogPosts
      .filter(post => !deletedSet.has(post.slug))
      .map(originalPost => {
        const cmsPost = cmsPosts.find(p => p.slug === originalPost.slug);
        return cmsPost || originalPost;
      });

    const originalSlugs = new Set(blogPosts.map(p => p.slug));
    const newCMSPosts = cmsPosts.filter(
      cmsPost => !originalSlugs.has(cmsPost.slug) && !deletedSet.has(cmsPost.slug)
    );

    return [...mergedOriginals, ...newCMSPosts].sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  } catch (error) {
    console.error("Error merging blog posts:", error);
    return blogPosts;
  }
}

export function getBlogBySlug(slug: string, cmsStore: CMSStore = {}): BlogPost | undefined {
  return getMergedBlogPosts(cmsStore).find(post => post.slug === slug);
}

export function getBlogById(id: string, cmsStore: CMSStore = {}): BlogPost | undefined {
  return getMergedBlogPosts(cmsStore).find(post => post.id === id);
}
