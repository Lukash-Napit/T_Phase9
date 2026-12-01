import { prisma } from './prisma';
import { cacheLife, cacheTag } from 'next/cache';
import { connection } from 'next/server';

export async function getPosts(author?: string) {
  'use cache';
  cacheLife('hours');
  cacheTag('posts');

  return await prisma.post.findMany({
    where: author ? { author: { contains: author, mode: 'insensitive' } } : undefined,
    orderBy: { published: 'desc' },
  });
}

export async function addPost(data: { title: string; content: string; author: string; category: string }) {
  return await prisma.post.create({ 
    data: {
      ...data,
      comments: 0,
    } 
  });
}

export async function getServerTime() {
  await connection();
  return new Date().toISOString();
}