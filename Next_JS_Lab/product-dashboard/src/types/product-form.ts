// Inputs give text, so price and stock are strings while the user is typing.
export type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};
