"use client";

import { useState, useEffect } from 'react';

// This is a mock user object. In a real Firebase app, this would come from `firebase/auth`.
interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

// This is a mock auth hook. It simulates a logged-out state.
// To test a logged-in state, you can change the default user state.
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching auth state
    const timer = setTimeout(() => {
      // To test logged-in state, uncomment the following lines:
      /*
      setUser({
        uid: '12345',
        email: 'user@example.com',
        displayName: 'Test User',
        photoURL: 'https://i.pravatar.cc/150?u=testuser'
      });
      */
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);
  
  return { user, loading };
}
