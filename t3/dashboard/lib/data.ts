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

// In-memory "database"
let rawPosts: Post[] = [
  { id: 1, title: 'Role-based access control', author: 'Alice', category: 'Backend', published: '2026-10-20', comments: 14 },
  { id: 2, title: 'Balancing learning and burnout', author: 'Bob', category: 'Career', published: '2026-10-06', comments: 18 },
];

// 1. Fetching function with caching
export async function getPosts(author?: string) {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');
  
  const posts = author 
    ? rawPosts.filter(p => p.author.toLowerCase().includes(author.toLowerCase()))
    : rawPosts;
    
  return posts;
}

// 2. Mutation function
export async function addPost(post: Omit<Post, 'id' | 'published' | 'comments'>) {
  const newPost: Post = {
    ...post,
    id: rawPosts.length + 1,
    published: new Date().toISOString().split('T')[0],
    comments: 0,
  };
  rawPosts = [newPost, ...rawPosts];
  return newPost;
}

// 3. Dynamic time function (This is the one you accidentally deleted!)
export async function getServerTime() {
  await connection(); // Prevents static build errors
  return new Date().toISOString();
}