export interface InventoryItem {
  _id?: string;
  name: string;
  quantity: number;
  price: number;
  supplier: string;
  date: string;
}

// ✅ Get all inventory items
export const getInventory = async (): Promise<InventoryItem[]> => {
  const res = await fetch("/api/inventory");
  if (!res.ok) throw new Error("Failed to fetch inventory");
  return res.json();
};

// ✅ Add a new inventory item
export const addInventory = async (item: InventoryItem): Promise<InventoryItem> => {
  const res = await fetch("/api/inventory", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  if (!res.ok) throw new Error("Failed to add inventory item");
  return res.json();
};

// ✅ Update an existing inventory item
export const updateInventory = async (id: string, item: InventoryItem): Promise<InventoryItem> => {
  const res = await fetch(`/api/inventory/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  if (!res.ok) throw new Error("Failed to update inventory item");
  return res.json();
};

// ✅ Delete an inventory item
export const deleteInventory = async (id: string): Promise<void> => {
  const res = await fetch(`/api/inventory/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete inventory item");
};
