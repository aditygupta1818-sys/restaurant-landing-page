"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <header className="bg-yellow-600 text-white shadow-md">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold">
          <Link href="/">Foodie</Link>
        </h1>

        {/* Hamburger Icon */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 font-medium">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/menu">Menu</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden flex flex-col gap-4 px-6 pb-4 font-medium bg-yellow600">
          <li onClick={() => setOpen(false)}>
            <Link href="/">Home</Link>
          </li>
          <li onClick={() => setOpen(false)}>
            <Link href="/menu">Menu</Link>
          </li>
          <li onClick={() => setOpen(false)}>
            <Link href="/about">About</Link>
          </li>
          <li onClick={() => setOpen(false)}>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      )}
    </header>
  );
}