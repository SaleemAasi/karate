import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";  
import Inventory from "@/models/Inventory";

export async function GET() {
  await dbConnect();
  const items = await Inventory.find();
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  await dbConnect();
  const body = await req.json();

  const newItem = await Inventory.create(body);
  return NextResponse.json(newItem, { status: 201 });
}
