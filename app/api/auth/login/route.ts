import { NextRequest, NextResponse } from 'next/server';
import { readUsers } from '../utils';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const users = await readUsers();
  const user = users.find((u: any) => u.email === body.email && u.password === body.password);
  if (!user) {
    return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
  }
  const res = NextResponse.json({ message: 'Logged in' });
  res.cookies.set('user', JSON.stringify({ id: user.id, name: user.name, role: user.role, email: user.email }), { path: '/' });
  return res;
}