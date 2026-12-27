"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "@/custom_components/Button";
import ThemeToggle from "@/custom_components/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/rendering", label: "Rendering" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  function linkStyles(href: string) {
    // "/products" must also be highlighted on pages like "/products/1".
    const isCurrentPage =
      pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
    return isCurrentPage
      ? "bg-brand text-white hover:bg-brand-dark"
      : "hover:bg-gray-200 dark:hover:bg-gray-700";
  }

  return (
    <nav className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="md:hidden">
          <Button
            variant="secondary"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Close" : "Menu"}
          </Button>
        </div>

        <div
          className={`${menuOpen ? "flex" : "hidden"} order-last w-full flex-col gap-1 md:order-none md:flex md:w-auto md:flex-row`}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`rounded-md px-3 py-2 text-sm font-medium ${linkStyles(link.href)}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <ThemeToggle />
      </div>
    </nav>
  );
}
