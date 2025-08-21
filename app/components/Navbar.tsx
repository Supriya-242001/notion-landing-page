"use client";
import { Menu, Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        isDark ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between h-14 px-4">
        <Link href="/" className="font-bold text-lg">
          supriya
        </Link>

        <div className="flex items-center gap-3 relative">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              isDark ? "hover:bg-zinc-800 text-white" : "hover:bg-gray-200 text-black"
            }`}
            title="Toggle Dark/Light Mode"
          >
            {isDark ? <Sun size={22} /> : <Moon size={22} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              isDark ? "hover:bg-zinc-800 text-white" : "hover:bg-gray-200 text-black"
            }`}
          >
            <Menu size={30} />
          </button>

          {menuOpen && (
            <div
              className={`absolute right-0 top-full mt-2 w-48 rounded-xl border shadow-lg duration-300 overflow-hidden z-50 ${
                isDark
                  ? "bg-white text-black border-zinc-900"
                  : "bg-black text-white border-gray-300"
              }`}
            >
              {["Profile", "Sign In", "Support"].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "")}`}
                  className="block px-4 py-2 text-sm" 
                  onClick={() => setMenuOpen(false)} 
                >
                  {item}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
