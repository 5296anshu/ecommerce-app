'use client';

import { useEffect, useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [current, setCurrent] = useState<User | null>(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        setCurrent(data.user);
        if (!data.user || data.user.role !== 'admin') {
          // redirect could happen but for now just limit
        }
      });

    // fetch all users for admin
    fetch('/api/auth/users')
      .then((res) => res.json())
      .then((data) => setUsers(data.users || []));
  }, []);

  if (!current) {
    return <p className="p-6">Loading...</p>;
  }
  if (current.role !== 'admin') {
    return <p className="p-6 text-red-600">Access denied</p>;
  }

  return (
    <div className="p-6 max-w-lg mx-auto sm:px-4">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
      <ul className="list-disc pl-5">
        {users.map((u) => (
          <li key={u.id}>
            {u.name} ({u.email}) - {u.role}
          </li>
        ))}
      </ul>
    </div>
  );
}