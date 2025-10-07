export interface InventoryItem {
  _id?: string;       // MongoDB ID, optional for new items
  name: string;
  category: string;
  quantity: number;
  unitPrice: number;
  dateAdded: string;  // format: YYYY-MM-DD
}
