'use client'; // Error boundaries MUST be client components

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>Could not load the dashboard</h2>
      <p>{error.message}</p>
      <button onClick={reset} style={{ padding: '0.5rem 1rem', marginTop: '1rem' }}>
        Try again
      </button>
    </div>
  );
}