import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(_req: NextRequest) {
  try {
    const contracts = await prisma.contract.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ contracts });
  } catch (err) {
    console.error('[GET /api/contracts]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
