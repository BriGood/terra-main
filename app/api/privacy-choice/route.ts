import { NextResponse } from 'next/server';
import { OPT_OUT_COOKIE, OPT_OUT_MAX_AGE } from '@/lib/privacy-cookie';

// Stores the /privacy-choices opt-out in a server-set cookie; lib/privacy.ts explains why.
// Readable by scripts on purpose, since the browser is what acts on it.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.optedOut !== 'boolean') {
    return NextResponse.json({ error: 'optedOut must be true or false' }, { status: 400 });
  }

  const response = new NextResponse(null, { status: 204 });
  response.cookies.set(OPT_OUT_COOKIE, body.optedOut ? '1' : '', {
    path: '/',
    maxAge: body.optedOut ? OPT_OUT_MAX_AGE : 0,
    sameSite: 'lax',
    secure: new URL(request.url).protocol === 'https:',
  });
  return response;
}
