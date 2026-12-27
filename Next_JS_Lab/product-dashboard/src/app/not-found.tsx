import Link from "next/link";
import { buttonStyles } from "@/custom_components/Button";

export default function NotFoundPage() {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">Page not found</h1>
      <p>The page or product you are looking for does not exist.</p>
      <Link href="/products" className={buttonStyles("primary")}>
        Back to products
      </Link>
    </>
  );
}
