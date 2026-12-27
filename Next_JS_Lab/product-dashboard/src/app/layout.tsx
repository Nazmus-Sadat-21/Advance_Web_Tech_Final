import type { Metadata } from "next";
import Navbar from "@/custom_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Inventory Dashboard",
  description: "Manage the products, prices and stock of an inventory",
};

// Runs before the page is painted, so a saved dark theme does not flash white.
const restoreTheme = `
  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.classList.add("dark");
  }
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  // suppressHydrationWarning: the script may change the class before React loads.
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        <Navbar />
        <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
