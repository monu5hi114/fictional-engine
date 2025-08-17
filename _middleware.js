// public/Backend/Build/_middleware.js
import { NextResponse } from 'next/server'

export function middleware(req) {
  const res = NextResponse.next()
  
  if (req.nextUrl.pathname.endsWith('.js.gz')) {
    res.headers.set('Content-Encoding', 'gzip')
    res.headers.set('Content-Type', 'application/javascript')
  }
  else if (req.nextUrl.pathname.endsWith('.wasm.gz')) {
    res.headers.set('Content-Encoding', 'gzip')
    res.headers.set('Content-Type', 'application/wasm')
  }
  else if (req.nextUrl.pathname.endsWith('.data.gz')) {
    res.headers.set('Content-Encoding', 'gzip')
    res.headers.set('Content-Type', 'application/octet-stream')
  }

  return res
}