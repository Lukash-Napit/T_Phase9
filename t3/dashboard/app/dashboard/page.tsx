import { Suspense } from 'react';
import { getPosts, getServerTime } from '@/lib/data';
import { CommentsChart } from './CommentsChart';
import { createPost } from './actions';

async function ServerTime() {
  const time = await getServerTime();
  return <p style={{ color: 'blue', fontSize: '0.9em' }}>Loaded on the server at {time}</p>;
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ author?: string }>;
}) {
  const { author } = await searchParams; // Next.js 16 async searchParams
  const posts = await getPosts(author);
  
  const chartData = posts.map(p => ({ title: p.title.substring(0, 10) + '...', comments: p.comments }));

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <Suspense fallback={<p>Loading time...</p>}>
        <ServerTime />
      </Suspense>

      {/* Server Action Form */}
      <div style={{ margin: '2rem 0', padding: '1rem', border: '1px solid #ddd' }}>
        <h2>Create a Post</h2>
        <form action={createPost} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '300px' }}>
          <input name="title" placeholder="Post Title" required />
          <textarea name="content" placeholder="Post Content" required />
          <button type="submit">Create</button>
        </form>
      </div>

      {/* Plain GET Form for Filtering */}
      <form method="GET" style={{ margin: '2rem 0' }}>
        <label htmlFor="author">Filter by Author: </label>
        <input id="author" name="author" defaultValue={author ?? ''} placeholder="e.g. Alice" />
        <button type="submit">Filter</button>
      </form>

      {/* Table */}
      <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ccc' }}>
            <th>Title</th><th>Author</th><th>Comments</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} style={{ borderBottom: '1px solid #eee' }}>
              <td>{post.title}</td>
              <td>{post.author}</td>
              <td>{post.comments}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Client Island */}
      <CommentsChart data={chartData} />
    </div>
  );
}