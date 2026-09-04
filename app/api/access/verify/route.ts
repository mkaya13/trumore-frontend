import { createHmac } from 'crypto';
import { NextResponse } from 'next/server';

const COOKIE_NAME = 'trumore_access';
const TOKEN_MESSAGE = 'trumore-access-v1';

function token(secret: string) {
  return createHmac('sha256', secret).update(TOKEN_MESSAGE).digest('base64url');
}

export async function POST(request: Request) {
  const configuredPin = process.env.APP_ACCESS_PIN;
  const secret = process.env.APP_ACCESS_SECRET;
  if (!configuredPin || !secret) return NextResponse.json({ error: 'Access is not configured.' }, { status: 503 });

  const body = await request.json().catch(() => null) as { pin?: unknown } | null;
  const submittedPin = typeof body?.pin === 'string' ? body.pin : '';
  const valid = submittedPin.length > 0 && submittedPin === configuredPin;
  if (!valid) return NextResponse.json({ error: 'Invalid access code.' }, { status: 401 });

  const response = NextResponse.json({ success: true });
  response.cookies.set(COOKIE_NAME, token(secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30,
    path: '/',
  });
  return response;
}
