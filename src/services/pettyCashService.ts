export type PettyCashItem = {
  _id?: string;
  depositBy: string;
  receivedBy: string;
  amount: number;
  date: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
};

export const getPettyCash = async (): Promise<PettyCashItem[]> => {
  const res = await fetch("/api/pettycash");
  if (!res.ok) throw new Error("Failed to fetch petty cash");
  return res.json();
};

export const addPettyCash = async (data: PettyCashItem): Promise<PettyCashItem> => {
  const res = await fetch("/api/pettycash", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to add petty cash");
  return res.json();
};

export const updatePettyCash = async (id: string, data: Partial<PettyCashItem>): Promise<PettyCashItem> => {
  const res = await fetch(`/api/pettycash/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update petty cash");
  return res.json();
};

export const deletePettyCash = async (id: string): Promise<{ message?: string }> => {
  const res = await fetch(`/api/pettycash/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete petty cash");
  return res.json();
};
