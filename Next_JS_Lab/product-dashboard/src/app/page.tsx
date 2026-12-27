import { products } from "@/data/products";

export default function HomePage() {
  const activeProducts = products.filter((product) => product.isActive).length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

  return (
    <>
      <h1>Product Inventory</h1>
      <p>Keep track of every product, price and stock level in one place.</p>
      <ul>
        <li>Total products: {products.length}</li>
        <li>Active products: {activeProducts}</li>
        <li>Total stock: {totalStock}</li>
      </ul>
    </>
  );
}
