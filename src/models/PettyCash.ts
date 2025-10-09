import mongoose, { Schema, model, models } from "mongoose";

const pettyCashSchema = new Schema(
  {
    depositBy: { type: String, required: true },
    receivedBy: { type: String, required: true },
    amount: { type: Number, required: true },
    date: { type: String, required: true },
    description: { type: String },
  },
  { timestamps: true }
);

const PettyCash = models.PettyCash || model("PettyCash", pettyCashSchema);
export default PettyCash;
