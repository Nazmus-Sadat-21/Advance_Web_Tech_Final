import Link from "next/link";
import RenderInfo from "@/custom_components/RenderInfo";

const pages = [
  {
    href: "/rendering/csr",
    title: "CSR",
    text: "The browser loads the products after the page opens.",
  },
  {
    href: "/rendering/ssr",
    title: "SSR",
    text: "The server loads the products again for every request.",
  },
  {
    href: "/rendering/ssg",
    title: "SSG",
    text: "The products are loaded once, during the build.",
  },
];

export default function RenderingPage() {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">Rendering</h1>
      <RenderInfo label="This page was rendered at" />
      <div className="grid gap-4 md:grid-cols-3">
        {pages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:border-brand dark:border-gray-700 dark:bg-gray-900 dark:hover:border-blue-400"
          >
            <h2 className="text-lg font-semibold">{page.title}</h2>
            <p className="text-sm">{page.text}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
