import { connection } from "next/server";
import ErrorMessages from "@/custom_components/ErrorMessages";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default async function HomePage() {
  await connection(); // load fresh data on every visit, not during the build

  let products: Product[] = [];
  let errors: string[] = [];

  try {
    const response = await api.get("/products");
    products = response.data.data;
  } catch (error) {
    errors = getErrorMessages(error);
  }

  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

  return (
    <>
      <h1>Product Inventory</h1>
      <p>Keep track of every product, price and stock level in one place.</p>
      <ErrorMessages messages={errors} />
      {errors.length === 0 && (
        <ul>
          <li>Total products: {products.length}</li>
          <li>Active products: {activeProducts}</li>
          <li>Total stock: {totalStock}</li>
        </ul>
      )}
    </>
  );
}
