'use client';

import { useEffect, useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function UserPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => setUser(data.user));
  }, []);

  if (!user) {
    return <p className="p-6">Loading...</p>;
  }
  if (user.role !== 'user') {
    return <p className="p-6 text-red-600">Access denied</p>;
  }

  return (
    <div className="p-6 max-w-lg mx-auto sm:px-4">
      <h1 className="text-2xl font-bold mb-4">User Panel</h1>
      <p>Welcome back, {user.name}!</p>
    </div>
  );
}