import { NextRequest, NextResponse } from 'next/server';

import { backendOrigin } from '@/lib/api-config';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

async function proxy(request: NextRequest, path: string[]) {
  const target = `${backendOrigin()}/api/${path.join('/')}${request.nextUrl.search}`;

  const headers = new Headers();
  const contentType = request.headers.get('content-type');
  if (contentType) headers.set('content-type', contentType);
  const authorization = request.headers.get('authorization');
  if (authorization) headers.set('authorization', authorization);
  const accept = request.headers.get('accept');
  if (accept) headers.set('accept', accept);

  const init: RequestInit = {
    method: request.method,
    headers,
    cache: 'no-store',
  };

  if (request.method !== 'GET' && request.method !== 'HEAD' && request.method !== 'OPTIONS') {
    init.body = await request.arrayBuffer();
  }

  try {
    const upstream = await fetch(target, init);
    const responseHeaders = new Headers(upstream.headers);
    responseHeaders.delete('content-encoding');
    responseHeaders.delete('transfer-encoding');

    return new NextResponse(upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Backend unreachable';
    return NextResponse.json(
      { detail: `API proxy error: ${message}` },
      { status: 502 }
    );
  }
}

type RouteContext = { params: { path: string[] } };

export async function OPTIONS(request: NextRequest, { params }: RouteContext) {
  return proxy(request, params.path);
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  return proxy(request, params.path);
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  return proxy(request, params.path);
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  return proxy(request, params.path);
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  return proxy(request, params.path);
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  return proxy(request, params.path);
}
