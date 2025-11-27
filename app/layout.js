import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Koren Law",
  description: "Pravne storitve, detektivske storitve, skladnost in projekti",
};

export default function RootLayout({ children }) {
  return (
    <html lang="sl">
      <body className="bg-gray-50 flex flex-col min-h-screen">
        {/* HEADER */}
        <header className="bg-black shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
            {/* LOGO */}
            <Link href="/">
              <div className="flex items-center space-x-3 cursor-pointer">
                <img
                  src="/logo.png"
                  alt="Koren Law Logo"
                  className="h-12 w-auto object-contain"
                />
                <span className="text-2xl font-bold text-red-600">
                  Koren Law
                </span>
              </div>
            </Link>

            {/* NAVIGATION */}
            <nav className="flex space-x-6 text-gray-300 font-semibold">
              <Link href="/" className="hover:text-red-600 transition">
                Domov
              </Link>
              <Link href="/storitve" className="hover:text-red-600 transition">
                Storitve
              </Link>
              <Link href="/kontakt" className="hover:text-red-600 transition">
                Kontakt
              </Link>
            </nav>
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-grow">{children}</main>

        {/* FOOTER */}
        <footer className="bg-black text-white py-10 text-center space-y-2">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
            {/* Footer Logo + opis */}
            <div>
              <img
                src="/logo.png"
                alt="Footer Logo"
                className="h-14 w-auto mb-4 opacity-90"
              />
              <p className="text-gray-300 text-sm">
                Strokovne pravne storitve, detektivske storitve, projekti in
                skladnost podjetij.
              </p>
            </div>

            {/* Navigacija */}
            <div>
              <h3 className="font-bold text-lg mb-3 text-red-500">
                Navigacija
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/" className="hover:text-white">
                    Domov
                  </Link>
                </li>
                <li>
                  <Link href="/storitve" className="hover:text-white">
                    Storitve
                  </Link>
                </li>
                <li>
                  <Link href="/kontakt" className="hover:text-white">
                    Kontakt
                  </Link>
                </li>
              </ul>
            </div>

            {/* Kontakt */}
            <div>
              <h3 className="font-bold text-lg mb-3 text-red-500">Kontakt</h3>
              <p className="text-gray-300">Telefon: 000 000 000</p>
              <p className="text-gray-300">Email: info@primer.si</p>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="text-gray-500 text-sm mt-10">
            © 2025 Koren Law • Vse pravice pridržane.
          </div>
        </footer>
      </body>
    </html>
  );
}
