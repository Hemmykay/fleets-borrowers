import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 });
    }

    const loans = await prisma.loan.findMany({
      where: { userId },
      include: {
        contract: true,
        payments: { orderBy: { paidAt: 'asc' } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ loans });
  } catch (err) {
    console.error('[GET /api/loans]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { userId, contractId, vehiclePrice, equityDeposited } = await req.json();

    if (!userId || !contractId) {
      return NextResponse.json({ error: 'userId and contractId are required' }, { status: 400 });
    }

    const contract = await prisma.contract.findUnique({ where: { id: contractId } });
    if (!contract) {
      return NextResponse.json({ error: 'Contract not found' }, { status: 404 });
    }

    const price = vehiclePrice ?? contract.vehiclePrice;
    const equity = equityDeposited ?? price * contract.equityPct;
    const principal = price - equity;

    const loan = await prisma.loan.create({
      data: {
        userId,
        contractId,
        vehiclePrice: price,
        principal,
        equityDeposited: equity,
        outstandingPrincipal: principal,
        apr: contract.apr,
        termMonths: 36,
        status: 'Pending',
      },
      include: { contract: true },
    });

    return NextResponse.json({ loan }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/loans]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
