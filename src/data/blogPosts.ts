import { BlogPost } from '../types/silver';
import { BLOG_POSTS_A } from './blogPostsA';
import { BLOG_POSTS_B } from './blogPostsB';

export const BLOG_POSTS: BlogPost[] = [...BLOG_POSTS_A, ...BLOG_POSTS_B];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
