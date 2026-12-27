"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();

  // "/products" must also be highlighted on pages like "/products/1".
  function isCurrentPage(href: string) {
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  }

  return (
    <nav className={styles.navbar}>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={isCurrentPage(link.href) ? styles.active : undefined}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
