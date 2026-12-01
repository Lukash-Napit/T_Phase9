import { getPosts } from '@/lib/data';

export async function GET() {
  const posts = await getPosts();
  const summary = posts.map(p => ({ id: p.id, title: p.title }));
  return Response.json(summary);
}