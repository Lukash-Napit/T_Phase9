import { Suspense } from 'react';
import { getPosts, getServerTime } from '@/lib/data';

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  });
}

async function ServerTime() {
  const time = await getServerTime();
  return <p style={{ color: 'blue' }}>Loaded on the server at {time}</p>;
}

export default async function DashboardPage() {
  const posts = await getPosts();
  const totalComments = posts.reduce((sum, post) => sum + post.comments, 0);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      
      {/* Wrapped in Suspense so the build succeeds and the time streams dynamically */}
      <Suspense fallback={<p>Loading server time...</p>}>
        <ServerTime />
      </Suspense>

      <p>{posts.length} posts, {totalComments} comments.</p>

      <div style={{ margin: '2rem 0', padding: '4rem', border: '2px dashed #ccc', textAlign: 'center' }}>
        Chart coming soon
      </div>

      <h2>Posts</h2>
      <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ccc' }}>
            <th>Title</th><th>Author</th><th>Category</th><th>Published</th><th>Comments</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} style={{ borderBottom: '1px solid #eee' }}>
              <td>{post.title}</td>
              <td>{post.author}</td>
              <td>{post.category}</td>
              <td>{formatDate(post.published)}</td>
              <td>{post.comments}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}