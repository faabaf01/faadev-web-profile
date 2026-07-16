"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const MenuBar = () => {
  const pathname = usePathname();
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <>
      <div className="flex flex-row gap-4 text-gray-400">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive
                  ? "bg-blue-200 text-black font-semibold" // Active styles
                  : "text-grey-600 hover:text-black" // Inactive styles
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>
    </>
  );
};

export default MenuBar;
