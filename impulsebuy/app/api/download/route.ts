import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get('token');
  if (!token || !token.startsWith('dW5sb2NrLQ')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const content = `You unlocked the thing! Token: ${token}\n\n— Ship it ugly. Ship it now.`;
  const headers = new Headers({
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Disposition': 'attachment; filename="impulse.txt"',
  });

  return new NextResponse(content, { headers });
}


