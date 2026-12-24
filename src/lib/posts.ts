import type { CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

/** Newest post first, then stable title tie-breaker. */
export const sortPosts = (posts: PostEntry[]) =>
  [...posts].sort((a, b) => {
    const diff = b.data.date.getTime() - a.data.date.getTime();
    if (diff !== 0) return diff;
    return a.id.localeCompare(b.id);
  });

export const postPath = (post: PostEntry) => `/posts/${post.id}`;

/** Dates stay in UTC so frontmatter dates never shift across timezones. */
export const postDate = (date: Date) => date.toISOString().slice(0, 10).replaceAll('-', '.');

export const postIsoDate = (date: Date) => date.toISOString().slice(0, 10);

export const postYear = (date: Date) => date.getUTCFullYear();

export const groupPostsByYear = (posts: PostEntry[]) => {
  const groups = new Map<number, PostEntry[]>();
  sortPosts(posts).forEach((post) => {
    const year = postYear(post.data.date);
    const bucket = groups.get(year);
    if (bucket) bucket.push(post);
    else groups.set(year, [post]);
  });
  return [...groups].map(([year, items]) => ({ year, items }));
};

export const postNeighbors = (posts: PostEntry[], current: PostEntry) => {
  const sorted = sortPosts(posts);
  const index = sorted.findIndex((item) => item.id === current.id);
  return {
    newer: index > 0 ? sorted[index - 1] : null,
    older: index >= 0 && index < sorted.length - 1 ? sorted[index + 1] : null,
  };
};

const stripMarkdown = (line: string) =>
  line
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/** Returns explicit summary or extracts a clean first-paragraph excerpt. */
export const postExcerpt = (post: PostEntry, maxLen = 78): string => {
  if (post.data.summary?.trim()) return post.data.summary.trim();

  const lines = (post.body ?? '').split('\n');
  let inFence = false;
  for (const raw of lines) {
    const trimmed = raw.trim();
    if (trimmed.startsWith('```')) {
      inFence = !inFence;
      continue;
    }
    if (inFence || !trimmed) continue;
    if (/^(?:#{1,6}\s|!\[|<img|<iframe|<video|---|\*\*\*|\|)/.test(trimmed)) continue;
    const candidate = trimmed.replace(/^>\s*/, '').replace(/^[-*+]\s+/, '').replace(/^\d+\.\s+/, '');
    if (/^(?:在线地址|产品介绍页|https?:\/\/)/.test(candidate)) continue;
    const plain = stripMarkdown(candidate);
    if (plain.length < 10) continue;
    return plain.length > maxLen ? `${plain.slice(0, maxLen).trimEnd()}…` : plain;
  }

  return post.data.duration ? `约 ${post.data.duration} 阅读` : '';
};
