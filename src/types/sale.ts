export interface SaleItem {
  _id?: string; // MongoDB ID, optional because new sales won't have it yet
  customer: string;
  product: string;
  quantity: number;
  unitPrice: number;
  total: number;
  paymentStatus: 'Paid' | 'Pending';
  shipmentStatus: 'Shipped' | 'Pending';
  date: string; // format: YYYY-MM-DD
}
