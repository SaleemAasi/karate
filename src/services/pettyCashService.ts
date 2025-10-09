export const getPettyCash = async () => {
  const res = await fetch("/api/pettycash");
  if (!res.ok) throw new Error("Failed to fetch petty cash");
  return res.json();
};

export const addPettyCash = async (data: any) => {
  const res = await fetch("/api/pettycash", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to add petty cash");
  return res.json();
};

export const updatePettyCash = async (id: string, data: any) => {
  const res = await fetch(`/api/pettycash/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update petty cash");
  return res.json();
};

export const deletePettyCash = async (id: string) => {
  const res = await fetch(`/api/pettycash/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete petty cash");
  return res.json();
};
