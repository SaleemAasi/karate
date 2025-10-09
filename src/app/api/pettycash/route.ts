import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import PettyCash from "@/models/PettyCash";

// 🧩 GET - Fetch all petty cash entries
export async function GET() {
  await connectDB();
  const cashList = await PettyCash.find();
  return NextResponse.json(cashList);
}

// ➕ POST - Add a new petty cash entry
export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const newCash = await PettyCash.create(body);
  return NextResponse.json(newCash, { status: 201 });
}
