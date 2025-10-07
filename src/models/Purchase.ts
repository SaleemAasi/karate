import mongoose, { Schema, Document, models } from 'mongoose';

export interface IPurchase extends Document {
  supplier: string;
  product: string;
  quantity: number;
  unitPrice: number;
  total: number;
  date: string;
  paymentStatus: 'Paid' | 'Pending';
  deliveryStatus: 'Delivered' | 'Pending';
}

const PurchaseSchema = new Schema<IPurchase>(
  {
    supplier: { type: String, required: true },
    product: { type: String, required: true },
    quantity: { type: Number, required: true },
    unitPrice: { type: Number, required: true },
    total: { type: Number, required: true },
    date: { type: String, required: true },
    paymentStatus: { type: String, enum: ['Paid', 'Pending'], default: 'Pending' },
    deliveryStatus: { type: String, enum: ['Delivered', 'Pending'], default: 'Pending' },
  },
  { timestamps: true }
);

const Purchase = models.Purchase || mongoose.model<IPurchase>('Purchase', PurchaseSchema);
export default Purchase;
