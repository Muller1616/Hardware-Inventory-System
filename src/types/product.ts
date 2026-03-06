export type Product = {
  id: string;
  name: string;
  category: string;
  brand: string | null;
  quantity: number;
  price: number;
  description: string | null;
  createdAt: string;
  updatedAt: string;
};

export const CATEGORIES = [
  "CPU",
  "GPU",
  "RAM",
  "Storage",
  "Motherboard",
  "PSU",
  "Cooling",
  "Case",
  "Other",
] as const;
