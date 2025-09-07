import { NextRequest, NextResponse } from 'next/server'

const toHttp = (u: string) => (u?.startsWith('ipfs://') ? `https://ipfs.io/ipfs/${u.slice(7)}` : u)

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get('url')
  if (!url) {
    return NextResponse.json({ error: 'Missing url' }, { status: 400 })
  }

  try {
    const target = toHttp(url)
    const res = await fetch(target, { cache: 'no-store' })
    if (!res.ok) {
      return NextResponse.json({ error: 'Upstream error', status: res.status }, { status: 502 })
    }
    const data = await res.json()
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'no-store',
      },
    })
  } catch (e) {
    return NextResponse.json({ error: 'Fetch failed' }, { status: 500 })
  }
}


