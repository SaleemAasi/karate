export interface Purchase {
  _id?: string;
  supplier: string;
  product: string;
  quantity: number;
  unitPrice: number;
  total: number;
  date: string;
  paymentStatus: 'Paid' | 'Pending';
  deliveryStatus: 'Delivered' | 'Pending';
}

const API_URL = '/api/purchases';

// ✅ Fetch all purchases
export async function getPurchases(): Promise<Purchase[]> {
  const res = await fetch(API_URL, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch purchases');
  return res.json();
}

// ✅ Add new purchase
export async function addPurchase(purchase: Purchase): Promise<Purchase> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(purchase),
  });
  if (!res.ok) throw new Error('Failed to add purchase');
  return res.json();
}

// ✅ Delete purchase by ID
export async function deletePurchase(id: string): Promise<{ success: boolean }> {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete purchase');
  return res.json();
}
