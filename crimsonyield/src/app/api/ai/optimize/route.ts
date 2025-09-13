import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { generateOptimization } from '../../../../lib/ai'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    // body can contain portfolio, risk tolerance etc.
    const result = await generateOptimization(body)
    return NextResponse.json({ ok: true, result })
  } catch (err) {
    console.error('AI optimize error', err)
    return NextResponse.json({ ok: false, error: String(err) }, { status:500 })
  }
}