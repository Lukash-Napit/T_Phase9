'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { getSession } from '@/lib/session';
import { addPost } from '@/lib/data';

const schema = z.object({
  title: z.string().min(3).max(120),
  content: z.string().min(5),
});

export async function createPost(prevState: any, formData: FormData) {
  const session = await getSession();
  if (!session || session.role !== 'admin') {
    return { error: 'Not authorized' };
  }

  const parsed = schema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
  });
  
  if (!parsed.success) {
    return { error: 'Invalid input: Title needs 3 chars, content needs 5.' };
  }

  await addPost({
    title: parsed.data.title,
    content: parsed.data.content,
    author: 'Admin User',
    category: 'General',
  });

  revalidatePath('/dashboard');
  return { success: true, message: 'Post created!' };
}