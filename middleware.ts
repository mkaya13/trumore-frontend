import { NextRequest, NextResponse } from 'next/server';

const COOKIE_NAME = 'trumore_access';
const TOKEN_MESSAGE = 'trumore-access-v1';

async function token(secret: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(TOKEN_MESSAGE));
  return Buffer.from(signature).toString('base64url');
}

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === '/access') return NextResponse.next();
  const secret = process.env.APP_ACCESS_SECRET;
  const expected = secret ? await token(secret) : '';
  if (request.cookies.get(COOKIE_NAME)?.value === expected && expected) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = '/access';
  return NextResponse.redirect(url);
}

export const config = { matcher: ['/((?!api/access|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'] };
