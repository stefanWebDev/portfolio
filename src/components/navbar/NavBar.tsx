"use client";

import Link from "next/link";

export const NavBar = () => {
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="absolute top-0 right-0 p-4 z-10">
      <div className="flex items-center gap-4">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={
              "text-sm opacity-70 hover:opacity-100 transition-opacity duration-200"
            }
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};
