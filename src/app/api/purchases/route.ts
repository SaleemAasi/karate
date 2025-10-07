import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Purchase from '@/models/Purchase';

// ✅ GET all purchases
export async function GET() {
  await dbConnect();
  const purchases = await Purchase.find();
  return NextResponse.json(purchases);
}

// ✅ POST a new purchase
export async function POST(req: Request) {
  await dbConnect();
  const body = await req.json();

  const total = body.quantity * body.unitPrice;
  const newPurchase = await Purchase.create({ ...body, total });

  return NextResponse.json(newPurchase, { status: 201 });
}
