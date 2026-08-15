"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Globe, Mail, Phone, Layers, ArrowRight } from "lucide-react";
import { categories } from "@/app/products/data";
import logoIcon from "@/assets/trivo_logo_icon.png";

export default function Footer() {
  const pathname = usePathname();

  // Helper to check if a route is active
  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  return (
    <footer className="relative bg-slate-950 text-slate-400 pt-24 pb-12 overflow-hidden border-t border-slate-900">
      {/* Subtle top brand-blue accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-blue/50 to-transparent" />

      {/* Background glow effects */}
      <div className="absolute -top-40 left-1/4 w-[400px] h-[400px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-brand-water/3 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand & About */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <Image
                  src={logoIcon}
                  alt="TRIVO Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-md"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bauhaus font-bold text-2xl leading-none text-white group-hover:text-brand-blue transition-colors">
                  TRIVO VALVE
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-brand-sky/80 mt-1">
                  Engineering LLP
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-slate-400 font-medium max-w-sm">
              Engineered corrosion-resistant fluid transfer systems and high-performance industrial valves. Reform · Perform · Transform.
            </p>

            <div className="flex gap-3">
              {[
                { Icon: Globe, href: "#", label: "Website" },
                { Icon: Mail, href: "mailto:Info@trivovalve.com", label: "Email" },
                { Icon: Phone, href: "tel:+919909225245", label: "Phone" }
              ].map(({ Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-slate-800 bg-slate-900/50 flex items-center justify-center text-slate-300 hover:text-brand-blue hover:border-brand-blue/40 hover:bg-slate-900 hover:scale-105 transition-all duration-300"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Products */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              Products
            </h4>
            <ul className="space-y-3.5 text-sm">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/products/${c.id}`}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group font-medium"
                  >
                    <ArrowRight className="size-3.5 text-brand-blue/40 group-hover:text-brand-blue group-hover:translate-x-1 transition-all" />
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Products", href: "/products" },
                { label: "Contact Us", href: "/contact" }
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group font-medium"
                  >
                    <ArrowRight className="size-3.5 text-brand-blue/40 group-hover:text-brand-blue group-hover:translate-x-1 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              Contact
            </h4>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <div className="mt-1 text-brand-blue shrink-0">
                  <Globe className="size-4 opacity-70" />
                </div>
                <p className="leading-relaxed font-medium text-slate-400">
                  G 1509, Road-E, Gate No. 2,
                  <br />
                  GIDC METODA, Rajkot - 360021, (Gujarat)
                </p>
              </div>

              <div className="flex gap-3 items-center">
                <Phone className="size-4 text-brand-blue opacity-70 shrink-0" />
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:+919909225245"
                    className="block text-slate-300 hover:text-brand-blue transition-colors font-semibold"
                  >
                    +91 99092 25245
                  </a>
                  <a
                    href="tel:+919924252545"
                    className="block text-slate-300 hover:text-brand-blue transition-colors font-semibold"
                  >
                    +91 99242 52545
                  </a>
                </div>
              </div>

              <div className="flex gap-3 items-center">
                <Mail className="size-4 text-brand-blue opacity-70 shrink-0" />
                <a
                  href="mailto:Info@trivovalve.com"
                  className="block text-slate-300 hover:text-brand-blue transition-colors font-semibold break-all"
                >
                  Info@trivovalve.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright and certification bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-wider text-slate-500 font-medium">
          <span>© 2026 Trivo Valve. All rights reserved.</span>
          <div className="flex items-center gap-4 font-semibold text-slate-400">
            <span className="flex items-center gap-1.5">
              <Layers className="size-4 text-brand-blue" />
              ISO 9001:2015
            </span>
            {/* <span className="text-slate-800">|</span>
            <span>ASTM F1545</span> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
