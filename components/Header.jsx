"use client"; // Client Component, ker uporablja useState
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-red-600">Koren Law</div>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex space-x-6 font-medium">
          <Link href="/" className="hover:text-red-600 transition">
            Domov
          </Link>
          <Link href="/storitve" className="hover:text-red-600 transition">
            Storitve
          </Link>
          <Link href="/kontakt" className="hover:text-red-600 transition">
            Kontakt
          </Link>
          <Link href="/o-nas" className="hover:text-red-600 transition">
            O nas
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div
            className="w-6 h-1 bg-black my-1 transition-transform"
            style={{
              transform: menuOpen
                ? "rotate(45deg) translateY(6px)"
                : "rotate(0)",
            }}
          />
          <div
            className="w-6 h-1 bg-black my-1 transition-opacity"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <div
            className="w-6 h-1 bg-black my-1 transition-transform"
            style={{
              transform: menuOpen
                ? "rotate(-45deg) translateY(-6px)"
                : "rotate(0)",
            }}
          />
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <nav className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col px-6 py-4 space-y-2 font-medium">
            <li>
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="hover:text-red-600 transition"
              >
                Domov
              </Link>
            </li>
            <li>
              <Link
                href="/storitve"
                onClick={() => setMenuOpen(false)}
                className="hover:text-red-600 transition"
              >
                Storitve
              </Link>
            </li>
            <li>
              <Link
                href="/kontakt"
                onClick={() => setMenuOpen(false)}
                className="hover:text-red-600 transition"
              >
                Kontakt
              </Link>
            </li>
            <li>
              <Link
                href="/o-nas"
                onClick={() => setMenuOpen(false)}
                className="hover:text-red-600 transition"
              >
                O nas
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
