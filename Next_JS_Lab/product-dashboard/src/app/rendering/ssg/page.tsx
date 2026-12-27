import ErrorMessages from "@/custom_components/ErrorMessages";
import ProductNames from "@/custom_components/ProductNames";
import RenderInfo from "@/custom_components/RenderInfo";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

// Render this page once during the build and serve the cached HTML.
export const dynamic = "force-static";

export default async function SsgPage() {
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
        Static Site Generation (SSG)
      </h1>
      <RenderInfo label="Generated during the build at" />
      <ErrorMessages messages={errors} />
      <ProductNames products={products} />
    </>
  );
}
