import { Schema, model, models } from "mongoose";

const SaleSchema = new Schema(
  {
    customer: { type: String, required: true },
    product: { type: String, required: true },
    quantity: { type: Number, required: true },
    unitPrice: { type: Number, required: true },
    total: { type: Number, required: true },
    paymentStatus: { type: String, enum: ["Paid", "Pending"], default: "Pending" },
    shipmentStatus: { type: String, enum: ["Shipped", "Pending"], default: "Pending" },
    date: { type: String, required: true },
  },
  { timestamps: true }
);

const Sale = models.Sale || model("Sale", SaleSchema);
export default Sale;
