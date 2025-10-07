import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Sale from "@/models/Sale";

export async function GET() {
  await dbConnect();
  const sales = await Sale.find();
  return NextResponse.json(sales);
}

export async function POST(req: Request) {
  await dbConnect();
  const body = await req.json();
  const sale = await Sale.create(body);
  return NextResponse.json(sale, { status: 201 });
}
