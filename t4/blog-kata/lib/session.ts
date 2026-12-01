// lib/session.ts
export async function getSession() {
  // Simulate a logged-in user. 
  // Change role to 'user' to test the unauthorized path.
  return { userId: 1, role: 'admin' }; 
}