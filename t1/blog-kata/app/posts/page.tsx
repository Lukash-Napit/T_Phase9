import Link from 'next/link';
import { LikeButton } from './LikeButton';

const posts = [
  { slug: 'hello', title: 'Hello' },
  { slug: 'second', title: 'Second post' },
  { slug: 'throw-error', title: 'This will throw an error' },
];

// Artificial delay to demonstrate loading.tsx
async function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function PostsPage() {
  await delay(1500); // 1.5 second delay

  return (
    <div>
      <h1>Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug} style={{ marginBottom: '1rem' }}>
            <Link href={`/posts/${post.slug}`}>{post.title}</Link>
            <LikeButton />
          </li>
        ))}
      </ul>
    </div>
  );
}