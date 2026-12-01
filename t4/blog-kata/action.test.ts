import { vi, test, expect } from 'vitest';
import { createPost } from './app/dashboard/actions';
import { getSession } from '@/lib/session';
import * as data from '@/lib/data';

vi.mock('@/lib/session', () => ({ getSession: vi.fn() }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/data', () => ({ addPost: vi.fn() }));

test('rejects non-admin callers and never writes', async () => {
  (getSession as any).mockResolvedValue({ userId: 2, role: 'user' });
  const formData = new FormData();
  formData.append('title', 'Hacked Post');
  formData.append('content', 'This should not be saved');

  const result = await createPost(null, formData);
  expect(result).toEqual({ error: 'Not authorized' });
  expect(data.addPost).not.toHaveBeenCalled();
});

test('rejects callers with no session and never writes', async () => {
  (getSession as any).mockResolvedValue(null); 
  const formData = new FormData();
  formData.append('title', 'Hacked Post');
  formData.append('content', 'This should not be saved');

  const result = await createPost(null, formData);
  expect(result).toEqual({ error: 'Not authorized' });
  expect(data.addPost).not.toHaveBeenCalled();
});

test('checks authorization before validation', async () => {
  (getSession as any).mockResolvedValue({ userId: 2, role: 'user' });
  const formData = new FormData(); 
  
  const result = await createPost(null, formData);
  expect(result).toEqual({ error: 'Not authorized' });
});

test('rejects invalid input from an admin and never writes', async () => {
  (getSession as any).mockResolvedValue({ userId: 1, role: 'admin' });
  const formData = new FormData();
  formData.append('title', 'x');
  formData.append('content', 'y');

  const result = await createPost(null, formData);
  expect(result).toEqual({ error: 'Invalid input: Title needs 3 chars, content needs 5.' });
  expect(data.addPost).not.toHaveBeenCalled();
});

test('writes and revalidates for a valid admin request', async () => {
  (getSession as any).mockResolvedValue({ userId: 1, role: 'admin' });
  const formData = new FormData();
  formData.append('title', 'Valid Title');
  formData.append('content', 'Valid Content');

  const result = await createPost(null, formData);
  expect(result).toEqual({ success: true, message: 'Post created!' });
  expect(data.addPost).toHaveBeenCalled(); 
});