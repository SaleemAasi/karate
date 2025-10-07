import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Inventory from "@/models/Inventory";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const item = await Inventory.findById(params.id);
  if (!item) return NextResponse.json({ message: "Item not found" }, { status: 404 });
  return NextResponse.json(item);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const data = await req.json();
  const updated = await Inventory.findByIdAndUpdate(params.id, data, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await connectDB();
  await Inventory.findByIdAndDelete(params.id);
  return NextResponse.json({ message: "Item deleted" });
}
