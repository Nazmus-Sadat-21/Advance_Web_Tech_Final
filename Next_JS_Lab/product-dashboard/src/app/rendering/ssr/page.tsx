import ErrorMessages from "@/custom_components/ErrorMessages";
import ProductNames from "@/custom_components/ProductNames";
import RenderInfo from "@/custom_components/RenderInfo";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

// Render this page again for every request.
export const dynamic = "force-dynamic";

export default async function SsrPage() {
  let products: Product[] = [];
  let errors: string[] = [];

  try {
    const response = await api.get("/products");
    products = response.data.data;
  } catch (error) {
    errors = getErrorMessages(error);
  }

  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">
        Server-Side Rendering (SSR)
      </h1>
      <RenderInfo label="Rendered on the server at" />
      <ErrorMessages messages={errors} />
      <ProductNames products={products} />
    </>
  );
}
