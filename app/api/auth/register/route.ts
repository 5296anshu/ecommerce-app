import { NextRequest, NextResponse } from 'next/server';
import { readUsers, writeUsers } from '../utils';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const users = await readUsers();

  // Basic validation
  if (!body.email || !body.password || !body.name) {
    return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
  }

  const exists = users.find((u: any) => u.email === body.email);
  if (exists) {
    return NextResponse.json({ message: 'User already exists' }, { status: 409 });
  }

  const newUser = {
    id: Date.now(),
    name: body.name,
    email: body.email,
    password: body.password, // plaintext for dummy
    role: 'user',
  };

  users.push(newUser);
  await writeUsers(users);

  // set cookie
  const res = NextResponse.json({ message: 'Created' }, { status: 201 });
  res.cookies.set('user', JSON.stringify({ id: newUser.id, name: newUser.name, role: newUser.role, email: newUser.email }), { path: '/' });
  return res;
}