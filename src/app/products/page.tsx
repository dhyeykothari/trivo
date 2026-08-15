/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Layers,
  Globe,
  Mail,
  Phone,
  ChevronDown,
} from "lucide-react";
import { categories, allProducts } from "./data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import factoryMachineryHero from "@/assets/factory_machinery_hero.png";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-brand-navy selection:bg-brand-blue/20 selection:text-brand-navy">
      <Header />

      {/* ── Hero Banner ────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-24 lg:py-32 text-white">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={factoryMachineryHero.src}
            alt="Factory Machinery"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for contrast and premium look */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/85 to-brand-navy/60" />
        </div>

        {/* Blueprint grid overlay */}
        <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />

        <div className="relative container mx-auto px-6 lg:px-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8 text-sm text-slate-300">
            <Link
              href="/"
              className="hover:text-brand-sky transition-colors font-medium"
            >
              Home
            </Link>
            <ChevronDown className="size-3 -rotate-90 text-slate-400" />
            <span className="text-brand-sky font-semibold">Products</span>
          </div>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-brand-sky" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-sky font-bold">
                / Product Catalogue
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-brand-sky to-blue-400">
                Industrial
              </span>
              <br />
              <span className="text-white">Grade Components</span>
            </h1>

            <p className="text-slate-300 text-lg max-w-xl leading-relaxed mb-8">
              Explore our complete range of precision-engineered stainless steel
              fittings, valves, and adapters — built for demanding chemical
              process, water treatment, and industrial piping applications.
            </p>

            {/* Stats strip */}
            <div className="flex flex-wrap gap-8">
              {[
                { v: `${allProducts.length}+`, l: "Products" },
                { v: String(categories.length), l: "Categories" },
                { v: "15–150mm", l: "Size Range" },
              ].map((s) => (
                <div key={s.l} className="flex items-center gap-3">
                  <div className="text-2xl font-black text-brand-sky">
                    {s.v}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-300 font-bold">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Category Showcase ──────────────────────────────────── */}
      <section className="py-20 bg-slate-50/50 relative border-b border-slate-100">
        <div className="absolute inset-0 blueprint-dots pointer-events-none" />
        <div className="relative container mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap justify-between items-end gap-6 mb-14">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-px w-6 bg-brand-blue" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                  / Categories
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-brand-navy">
                Product Categories
              </h2>
            </div>
          </div>

          {/* Category cards — now link to individual pages */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/products/${cat.id}`}
                className="group relative text-left bg-white p-3 rounded-2xl border border-slate-200/80 hover:border-brand-blue/60 hover:shadow-md transition-all duration-300 overflow-hidden block"
              >
                {/* Minimal hover overlay */}
                <div className="absolute inset-0 bg-slate-50/0 group-hover:bg-slate-50/30 transition-colors duration-300" />

                {/* Image container */}
                <div className="relative w-full aspect-[4/3] bg-slate-50/80 rounded-xl overflow-hidden mb-4 border border-slate-100">
                  <img
                    src={(cat.image as any).src || cat.image}
                    alt={cat.title}
                    loading="lazy"
                    className="w-full h-full object-contain p-6 group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  {/* Tag badge */}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg font-mono text-[9px] uppercase tracking-widest text-slate-500 border border-white/80 shadow-sm">
                    {cat.tag}
                  </div>
                </div>

                {/* Info */}
                <div className="relative p-2">
                  <div className="text-[10px] text-brand-blue uppercase tracking-[0.2em] mb-1.5 font-bold flex items-center gap-2">
                    <span>
                      {String(i + 1).padStart(2, "0")} — {cat.subtitle}
                    </span>
                  </div>
                  <h3 className="font-black text-xl mb-2 text-brand-navy group-hover:text-brand-blue transition-colors duration-300">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2">
                    {cat.description}
                  </p>

                  {/* Bottom meta */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-100 text-[10px] font-mono uppercase tracking-wider text-slate-500">
                        <ShieldCheck className="size-3 text-brand-blue" />
                        {cat.material}
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        {cat.productCount} Items
                      </span>
                    </div>
                    <ArrowRight className="size-4 text-slate-400 group-hover:text-brand-blue group-hover:translate-x-0.5 transition-all duration-300" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Strip ──────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="relative bg-gradient-to-br from-slate-50 via-sky-50/40 to-brand-blue/5 rounded-3xl p-10 lg:p-16 overflow-hidden border border-slate-100 shadow-xl shadow-slate-100/50 group/cta">
            {/* Glowing active ambient lights */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-blue/10 rounded-full blur-[100px] group-hover/cta:bg-brand-blue/15 transition-colors duration-700 pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-brand-water/10 rounded-full blur-[80px] pointer-events-none" />

            {/* Fine decorative grid pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

            <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-blue"></span>
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue font-bold">
                    Custom Requirements
                  </span>
                </div>
                <h3 className="text-3xl lg:text-4xl font-black tracking-tight text-brand-navy mb-4 leading-tight">
                  Need a custom specification?
                </h3>
                <p className="text-slate-600 text-base leading-relaxed max-w-xl font-medium">
                  We engineer custom column adapters, fittings, and valves to
                  your exact specifications. Send us your requirements and
                  receive a technical quote within 48 hours.
                </p>
              </div>
              <div className="shrink-0 w-full lg:w-auto">
                <Link
                  href="/contact"
                  className="relative inline-flex w-full lg:w-auto items-center justify-center gap-3 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white bg-brand-blue rounded-xl hover:bg-brand-blue/90 hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/35 group/btn overflow-hidden"
                >
                  Request Quote
                  <ArrowRight className="size-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
