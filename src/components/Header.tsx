"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { categories } from "@/app/products/data";
import logoIcon from "@/assets/trivo_logo_icon.png";

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Helper to check if a route is active
  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  return (
    <header className="w-full">
      {/* ── Nav ──────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-100/80 px-4 nav-desktop:px-8 xl:px-12 py-4 flex justify-between items-center shadow-sm shadow-slate-100/20">
        <Link href="/" className="flex items-center gap-3 group nav-desktop:flex-1">
          {/* Logo mark image */}
          <div className="relative w-10 h-10 flex items-center justify-center">
            <Image
              src={logoIcon}
              alt="TRIVO Logo"
              width={40}
              height={40}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-bauhaus font-bold text-2xl leading-none text-brand-navy">
              TRIVO VALVE
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-brand-blue/70">
              Engineering LLP
            </span>
          </div>
        </Link>

        <div className="hidden nav-desktop:flex gap-5 xl:gap-8 text-[13px] font-bold uppercase tracking-wide nav-desktop:flex-1 justify-center whitespace-nowrap">
          <Link
            href="/"
            className={`transition-colors relative py-0.5 group ${isActive("/") && pathname === "/"
              ? "text-brand-blue"
              : "text-slate-600 hover:text-brand-blue"
              }`}
          >
            Home
            <span
              className={`absolute bottom-0 left-0 h-0.5 bg-brand-blue rounded-full transition-all duration-300 ${isActive("/") && pathname === "/" ? "right-0 w-full" : "w-0 group-hover:w-full"
                }`}
            />
          </Link>
          <Link
            href="/about"
            className={`transition-colors relative py-0.5 group ${isActive("/about")
              ? "text-brand-blue"
              : "text-slate-600 hover:text-brand-blue"
              }`}
          >
            About Us
            <span
              className={`absolute bottom-0 left-0 h-0.5 bg-brand-blue rounded-full transition-all duration-300 ${isActive("/about") ? "right-0 w-full" : "w-0 group-hover:w-full"
                }`}
            />
          </Link>

          {/* Products Dropdown Nav Item */}
          <div className="relative group py-0.5 flex items-center">
            <Link
              href="/products"
              className={`transition-colors relative flex items-center gap-1 group pb-0.5 ${isActive("/products")
                ? "text-brand-blue"
                : "text-slate-600 hover:text-brand-blue"
                }`}
            >
              Products
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-brand-blue rounded-full transition-all duration-300 ${isActive("/products") ? "right-0 w-full" : "w-0 group-hover:w-full"
                  }`}
              />
            </Link>

            {/* Dropdown Menu overlay */}
            <div className="absolute left-0 top-[100%] pt-3 w-64 opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-300 origin-top-left z-50">
              <div className="bg-white/95 backdrop-blur-md border border-slate-100/80 rounded-xl shadow-xl py-2 flex flex-col gap-0.5 overflow-hidden">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/products/${cat.id}`}
                    className="px-4 py-2.5 text-[12px] font-bold text-slate-600 hover:text-brand-blue hover:bg-slate-50 transition-colors flex items-center justify-between group/item"
                  >
                    <span>{cat.title}</span>
                    <span className="text-[10px] text-slate-400 font-normal px-2 py-0.5 bg-slate-100 rounded-full group-hover/item:bg-brand-blue/10 group-hover/item:text-brand-blue transition-colors">
                      {cat.productCount} Items
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/contact"
            className={`transition-colors relative py-0.5 group ${isActive("/contact")
              ? "text-brand-blue"
              : "text-slate-600 hover:text-brand-blue"
              }`}
          >
            Contact
            <span
              className={`absolute bottom-0 left-0 h-0.5 bg-brand-blue rounded-full transition-all duration-300 ${isActive("/contact") ? "right-0 w-full" : "w-0 group-hover:w-full"
                }`}
            />
          </Link>
        </div>

        {/* Right side placeholder to center the nav menu */}
        <div className="hidden nav-desktop:block nav-desktop:flex-1" />

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="nav-desktop:hidden p-2 text-slate-600 hover:text-brand-blue hover:bg-slate-50 transition-colors rounded-lg"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu Panel */}
        <div
          className={`absolute left-0 right-0 top-full bg-white/95 backdrop-blur-lg border-b border-slate-100/80 shadow-lg px-6 py-6 flex flex-col gap-4 transition-all duration-300 ease-in-out origin-top ${isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
            } nav-desktop:hidden`}
        >
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className={`text-sm font-bold uppercase tracking-wider py-2 border-b border-slate-100/50 transition-colors ${isActive("/") && pathname === "/" ? "text-brand-blue" : "text-slate-600 hover:text-brand-blue"
              }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={() => setIsOpen(false)}
            className={`text-sm font-bold uppercase tracking-wider py-2 border-b border-slate-100/50 transition-colors ${isActive("/about") ? "text-brand-blue" : "text-slate-600 hover:text-brand-blue"
              }`}
          >
            About Us
          </Link>
          <div className="flex flex-col border-b border-slate-100/50 pb-2">
            <Link
              href="/products"
              onClick={() => setIsOpen(false)}
              className={`text-sm font-bold uppercase tracking-wider py-2 transition-colors ${isActive("/products") ? "text-brand-blue" : "text-slate-600 hover:text-brand-blue"
                }`}
            >
              Products
            </Link>
            <div className="flex flex-col pl-4 gap-2.5 pt-1">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products/${cat.id}`}
                  onClick={() => setIsOpen(false)}
                  className="text-xs font-bold text-slate-500 hover:text-brand-blue transition-colors flex items-center justify-between"
                >
                  <span>{cat.title}</span>
                  <span className="text-[10px] text-slate-400 font-normal px-2 py-0.5 bg-slate-100 rounded-full">
                    {cat.productCount}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className={`text-sm font-bold uppercase tracking-wider py-2 transition-colors ${isActive("/contact") ? "text-brand-blue" : "text-slate-600 hover:text-brand-blue"
              }`}
          >
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
