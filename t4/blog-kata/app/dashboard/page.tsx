import { Suspense } from 'react';
import Image from 'next/image';
import { getPosts, getServerTime } from '@/lib/data';
import { CommentsChart } from './CommentsChart';
import { CreatePostForm } from './CreatePostForm';

export const metadata = {
  title: 'Dashboard | My Blog',
  description: 'View post and comment activity on the dashboard.',
};

async function ServerTime() {
  const time = await getServerTime();
  return <p style={{ color: 'blue', fontSize: '0.9em' }}>Loaded on the server at {time}</p>;
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ author?: string }>;
}) {
  const { author } = await searchParams;
  const posts = await getPosts(author);
  
  const chartData = posts.map(p => ({ 
    title: p.title.substring(0, 10) + '...', 
    comments: p.comments 
  }));

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <h1>Dashboard</h1>
      
      <Suspense fallback={<p>Loading time...</p>}>
        <ServerTime />
      </Suspense>

      <div style={{ margin: '2rem 0' }}>
        <Image 
          src="/hero-placeholder.jpg" 
          alt="Weekly post activity chart" 
          width={1200} 
          height={400} 
          priority 
          style={{ borderRadius: '8px', objectFit: 'cover', width: '100%', height: 'auto' }}
        />
      </div>

       <CreatePostForm />

      <form method="GET" style={{ margin: '2rem 0' }}>
        <label htmlFor="author" style={{ marginRight: '0.5rem' }}>Filter by Author: </label>
        <input id="author" name="author" defaultValue={author ?? ''} placeholder="e.g. Admin User" style={{ padding: '0.5rem' }} />
        <button type="submit" style={{ padding: '0.5rem', marginLeft: '0.5rem' }}>Filter</button>
      </form>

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

      <CommentsChart data={chartData} />
    </div>
  );
}