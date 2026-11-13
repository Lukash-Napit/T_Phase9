import { cacheLife, cacheTag } from 'next/cache';
import { connection } from 'next/server';

export type Post = {
  id: number;
  title: string;
  author: string;
  category: string;
  published: string;
  comments: number;
};

const rawPosts: Post[] = [
  { id: 1, title: 'Role-based access control', author: 'Lukash Napit', category: 'Backend', published: '2026-10-20', comments: 14 },
  { id: 2, title: 'Balancing learning and burnout', author: 'Maria Garcia', category: 'Career', published: '2026-10-06', comments: 18 },
  { id: 3, title: 'Animations that respect reduced motion', author: 'John Doe', category: 'CSS', published: '2026-09-22', comments: 13 },
];

// 'use cache' caches the result of this specific function.
// cacheLife('hours') means it will revalidate in the background every hour.
export async function getPosts() {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return rawPosts;
}

export async function getServerTime() {
  await connection(); // Suspends during build, executes on every request
  return new Date().toISOString();
}