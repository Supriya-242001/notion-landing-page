"use client";

import { ChevronDown, Github, Linkedin, Twitter } from "lucide-react";
import { useEffect, useState } from "react";

type Section = "product" | "resources" | "company";

export default function Footer() {
  const [openSection, setOpenSection] = useState<Section | null>(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    setIsDark(html.classList.contains("dark"));

    const observer = new MutationObserver(() => {
      setIsDark(html.classList.contains("dark"));
    });
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const toggleSection = (section: Section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const titles: Record<Section, string[]> = {
    product: ["Features", "Pricing", "Integrations"],
    resources: ["Blog", "Help Center", "Case Studies"],
    company: ["About Us", "Careers", "Contact"],
  };

  return (
    <footer
      className={`transition-colors duration-500 ${
        isDark ? "bg-black text-gray-300" : "bg-white text-black"
      }`}
    >
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col space-y-4 mb-10">
          <h2 className={`text-xl font-bold ${isDark ? "text-white" : "text-black"}`}>
            Notion Landing Page
          </h2>
          <p className="text-sm max-w-md">
            Making your digital life simpler, one line of code at a time.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              aria-label="Twitter"
              className={`transition-colors ${
                isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-black"
              }`}
            >
              <Twitter size={20} />
            </a>
            <a
              href="#"
              aria-label="GitHub"
              className={`transition-colors ${
                isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-black"
              }`}
            >
              <Github size={20} />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className={`transition-colors ${
                isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-black"
              }`}
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 gap-6">
          {(["product", "resources", "company"] as Section[]).map((section) => (
            <div key={section}>
              <button
                onClick={() => toggleSection(section)}
                className={`flex justify-between items-center w-full text-left font-semibold mb-3 px-4 py-2 rounded-lg shadow-lg transition-colors duration-200 ${
                  isDark
                    ? "bg-black hover:bg-gray-900 text-white"
                    : "bg-white hover:bg-gray-100 text-black"
                }`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
                <ChevronDown
                  className={`transform transition-transform ${
                    openSection === section ? "rotate-180" : ""
                  }`}
                  size={18}
                />
              </button>
              {openSection === section && (
                <ul className="space-y-2 text-sm pl-2">
                  {titles[section].map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className={`transition-colors ${
                          isDark ? "hover:text-white" : "hover:text-black"
                        }`}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        className={`border-t py-4 text-center text-sm transition-colors duration-300 ${
          isDark ? "border-gray-800 text-gray-500" : "border-gray-300 text-gray-700"
        }`}
      >
        © {new Date().getFullYear()} Notion Landing Page. All rights reserved.
      </div>
    </footer>
  );
}
