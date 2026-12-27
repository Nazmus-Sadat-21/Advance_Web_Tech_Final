export type Product = {
  id: number;
  name: string;
  description: string | null;
  price: number | string; // the API sends decimals as text, for example "999.99"
  stock: number;
  category: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};
