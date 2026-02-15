import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

const ADMIN_EMAIL = 'mukhammadziyo554@gmail.com';
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  if (email === ADMIN_EMAIL) {
    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: '1d' });
    return NextResponse.json({ token, admin: true });
  }
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
