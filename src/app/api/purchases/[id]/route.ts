import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Purchase from "@/models/Purchase";

interface RouteParams {
  params: {
    id: string;
  };
}

export async function DELETE(_req: Request, { params }: RouteParams) {
  await dbConnect();

  try {
    const deleted = await Purchase.findByIdAndDelete(params.id);

    if (!deleted) {
      return NextResponse.json({ message: "Purchase not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error) {
    console.error("Delete error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
