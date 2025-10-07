import mongoose, { Schema, Document, models } from "mongoose";

export interface IInventory extends Document {
  type: "raw" | "finished";
  name: string;
  category: string;
  quantity: number;
  pricePerUnit: number;
  status: "low" | "ok";
}

const InventorySchema = new Schema<IInventory>(
  {
    type: { type: String, required: true, enum: ["raw", "finished"] },
    name: { type: String, required: true },
    category: { type: String, required: true },
    quantity: { type: Number, required: true },
    pricePerUnit: { type: Number, required: true },
    status: { type: String, enum: ["low", "ok"], default: "ok" },
  },
  { timestamps: true }
);

export default models.Inventory || mongoose.model<IInventory>("Inventory", InventorySchema);
