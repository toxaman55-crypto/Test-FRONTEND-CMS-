import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import type { View } from "./Types";

type HeaderSiteProps = {
  onNavigate: (view: View) => void;
};

const linkClass =
  "text-base text-black no-underline px-2 py-1 rounded-md transition-shadow duration-300 hover:shadow-md";

const mobileLinkClass =
  "text-base text-black no-underline py-4 transition-shadow duration-300 hover:shadow-md";

export function HeaderSite({ onNavigate }: HeaderSiteProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigate = (view: View) => {
    onNavigate(view);
    setMenuOpen(false);
  };

  return (
    <header className="px-6 lg:px-16 py-6 relative">
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold text-black">Site name</div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate("landing");
            }}
            className={linkClass}
          >
            Home
          </a>
          <a href="#" className={linkClass}>
            Menu
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate("contact");
            }}
            className={linkClass}
          >
            Contact us
          </a>
          <button
            onClick={() => handleNavigate("contact")}
            className="bg-black text-white text-sm font-medium px-5 py-3 rounded-md"
          >
            Send form
          </button>
        </nav>

        {/* Burger button (mobile only) */}
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="lg:hidden text-black text-2xl"
        >
          <FaBars />
        </button>
      </div>

      {/* Fullscreen mobile menu overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-50 bg-white flex flex-col px-6 py-6 transition-all duration-300 ease-in-out ${
          menuOpen
            ? "opacity-100 translate-x-0 pointer-events-auto"
            : "opacity-0 translate-x-4 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold text-black">Site name</div>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="text-black text-2xl"
          >
            <FaXmark />
          </button>
        </div>

        <nav className="flex flex-col divide-y divide-gray-200 border-t border-b border-gray-200 mt-8">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate("landing");
            }}
            className={mobileLinkClass}
          >
            Home
          </a>
          <a href="#" className={mobileLinkClass}>
            Menu
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate("contact");
            }}
            className={mobileLinkClass}
          >
            Contact us
          </a>
        </nav>

        <button
          onClick={() => handleNavigate("contact")}
          className="bg-black text-white text-sm font-medium px-5 py-3 rounded-md mt-8 w-fit"
        >
          Send form
        </button>
      </div>
    </header>
  );
}