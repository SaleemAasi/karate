import { SaleItem } from "@/types/sale"; // export SaleItem to a types file

export const getSales = async (): Promise<SaleItem[]> => {
  const res = await fetch("/api/sales");
  if (!res.ok) throw new Error("Failed to fetch sales");
  return res.json();
};

export const addSale = async (data: Omit<SaleItem, "_id" | "total">): Promise<SaleItem> => {
  const res = await fetch("/api/sales", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to add sale");
  return res.json();
};

export const updateSale = async (
  id: string,
  data: Partial<Omit<SaleItem, "_id" | "total">>
): Promise<SaleItem> => {
  const res = await fetch(`/api/sales/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update sale");
  return res.json();
};

export const deleteSale = async (id: string): Promise<{ message: string }> => {
  const res = await fetch(`/api/sales/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete sale");
  return res.json();
};
