import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const res = NextResponse.json({ message: 'Logged out' });
  res.cookies.set('user', '', { path: '/', maxAge: 0 });
  return res;
}