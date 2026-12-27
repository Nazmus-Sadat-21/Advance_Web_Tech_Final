import { connection } from "next/server";
import ErrorMessages from "@/custom_components/ErrorMessages";
import StatCard from "@/custom_components/StatCard";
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
      <h1 className="text-3xl font-bold text-blue-700 sm:text-4xl dark:text-blue-400">
        Product Inventory
      </h1>
      <p>Keep track of every product, price and stock level in one place.</p>
      <ErrorMessages messages={errors} />
      {errors.length === 0 && (
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Total products" value={products.length} />
          <StatCard label="Active products" value={activeProducts} />
          <StatCard label="Total stock" value={totalStock} />
        </div>
      )}
    </>
  );
}
