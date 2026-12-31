import fs from 'node:fs'
import path from 'node:path'
import { Readable } from 'node:stream'
import type { NextRequest } from 'next/server'

export const runtime = 'nodejs'

const VIDEO_ROOT = path.resolve(process.cwd(), 'Karya-Video')

function resolveSafeVideoPath(segments: string[]): string | null {
  const decoded = segments.map(segment => {
    try {
      return decodeURIComponent(segment)
    } catch {
      return segment
    }
  })

  const candidate = path.resolve(VIDEO_ROOT, ...decoded)

  if (!candidate.startsWith(VIDEO_ROOT + path.sep)) {
    return null
  }

  return candidate
}

function getContentType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase()

  if (ext === '.mp4') return 'video/mp4'
  if (ext === '.webm') return 'video/webm'
  if (ext === '.mov') return 'video/quicktime'

  return 'application/octet-stream'
}

export async function HEAD(_request: NextRequest, context: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await context.params
  const filePath = resolveSafeVideoPath(slug)

  if (!filePath || !fs.existsSync(filePath)) {
    return new Response('Video tidak ditemukan', { status: 404 })
  }

  const stat = fs.statSync(filePath)

  return new Response(null, {
    status: 200,
    headers: {
      'Content-Type': getContentType(filePath),
      'Content-Length': String(stat.size),
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=3600'
    }
  })
}

export async function GET(request: NextRequest, context: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await context.params
  const filePath = resolveSafeVideoPath(slug)

  if (!filePath || !fs.existsSync(filePath)) {
    return new Response('Video tidak ditemukan', { status: 404 })
  }

  const stat = fs.statSync(filePath)
  const fileSize = stat.size
  const contentType = getContentType(filePath)
  const rangeHeader = request.headers.get('range')

  if (rangeHeader) {
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader)

    if (!match) {
      return new Response('Range tidak valid', { status: 416 })
    }

    const start = match[1] ? Number.parseInt(match[1], 10) : 0
    const end = match[2] ? Math.min(Number.parseInt(match[2], 10), fileSize - 1) : fileSize - 1

    if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= fileSize) {
      return new Response('Range di luar batas file', {
        status: 416,
        headers: { 'Content-Range': `bytes */${fileSize}` }
      })
    }

    const chunkSize = end - start + 1
    const nodeStream = fs.createReadStream(filePath, { start, end })
    const webStream = Readable.toWeb(nodeStream) as ReadableStream

    return new Response(webStream, {
      status: 206,
      headers: {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': String(chunkSize),
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600'
      }
    })
  }

  const nodeStream = fs.createReadStream(filePath)
  const webStream = Readable.toWeb(nodeStream) as ReadableStream

  return new Response(webStream, {
    status: 200,
    headers: {
      'Content-Length': String(fileSize),
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=3600'
    }
  })
}
