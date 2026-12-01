import { notFound } from 'next/navigation';

const posts = [
  { slug: 'hello', title: 'Hello' },
  { slug: 'second', title: 'Second post' },
];

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Deliberately throw an error for the 'throw-error' slug
  if (slug === 'throw-error') {
    throw new Error('This is a deliberate error for the error boundary test.');
  }

  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    notFound();
  }

  return <h1>{post.title}</h1>;
}