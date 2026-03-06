import { NextRequest, NextResponse } from 'next/server';
import { readUsers } from '../utils';

export async function GET(request: NextRequest) {
  // simply return users without passwords
  const users = await readUsers();
  const safe = users.map((u: any) => ({ id: u.id, name: u.name, email: u.email, role: u.role }));
  return NextResponse.json({ users: safe });
}