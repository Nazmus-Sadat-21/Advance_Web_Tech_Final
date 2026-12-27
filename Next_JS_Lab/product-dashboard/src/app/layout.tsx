import type { Metadata } from "next";
import Navbar from "@/custom_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Inventory Dashboard",
  description: "Manage the products, prices and stock of an inventory",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
