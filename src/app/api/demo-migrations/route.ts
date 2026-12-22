import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const dir = join(process.cwd(), 'supabase', 'migrations')
    const files = (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort()
    const migrations = await Promise.all(
      files.map((file) => readFile(join(dir, file), 'utf8'))
    )
    return NextResponse.json({ migrations })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load migrations' },
      { status: 500 }
    )
  }
}
