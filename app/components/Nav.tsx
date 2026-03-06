'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

function Nav() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.user) setUser(data.user);
      });
  }, []);

  const logout = useCallback(async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/login');
  }, [router]);

  return (
    <nav className=" w-full p-4 bg-gray-100 flex flex-wrap justify-between items-center">
      <div className="space-x-4 ">
        <a href="/" className="font-bold">
          Home
        </a>
        {!user && (
          <>
            <a href="/login">Login</a>
            <a href="/signup">Signup</a>
          </>
        )}
        {user && user.role === 'admin' && <a href="/admin">Admin Panel</a>}
        {user && user.role === 'user' && <a href="/user">User Panel</a>}
        {user && <a href="/profile">Profile</a>}
      </div>
      {user && (
        <div className="flex items-center space-x-2">
          <span className="truncate max-w-xs">{user.name}</span>
          <button onClick={logout} className="text-red-600">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

export default React.memo(Nav);
