'use client';

import { useActionState } from 'react';
import { createPost } from './actions';

export function CreatePostForm() {
  // useActionState connects the action and manages the state/errors
  const [state, formAction, isPending] = useActionState(createPost, null);

  return (
    <div style={{ margin: '2rem 0', padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Create a Post</h2>
      <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '400px' }}>
        <input name="title" placeholder="Post Title" required style={{ padding: '0.5rem' }} />
        <textarea name="content" placeholder="Post Content" required style={{ padding: '0.5rem' }} />
        <button type="submit" disabled={isPending} style={{ padding: '0.5rem', cursor: 'pointer' }}>
          {isPending ? 'Creating...' : 'Create Post'}
        </button>
      </form>
      {state?.error && <p style={{ color: 'red' }}>{state.error}</p>}
      {state?.success && <p style={{ color: 'green' }}>{state.message}</p>}
    </div>
  );
}