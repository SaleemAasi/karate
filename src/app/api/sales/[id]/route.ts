import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Sale from "@/models/Sale";

interface Params {
  params: { id: string };
}

export async function DELETE(_req: Request, { params }: Params) {
  await dbConnect();
  const deleted = await Sale.findByIdAndDelete(params.id);
  if (!deleted)
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json({ message: "Deleted successfully" });
}

export async function PUT(req: Request, { params }: Params) {
  await dbConnect();
  const body = await req.json();
  const updated = await Sale.findByIdAndUpdate(params.id, body, { new: true });
  if (!updated)
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(updated);
}
