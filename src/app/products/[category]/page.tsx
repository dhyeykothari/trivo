/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { use, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Layers,
  Globe,
  Mail,
  Phone,
  Search,
  ChevronDown,
  Package,
  Ruler,
  Atom,
} from "lucide-react";
import { categories, allProducts } from "../data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = use(params);
  const [searchQuery, setSearchQuery] = useState("");

  const category = categories.find((c) => c.id === categorySlug);
  const categoryProducts = allProducts.filter(
    (p) => p.category === categorySlug
  );

  const searchedProducts = searchQuery
    ? categoryProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.type.toLowerCase().includes(searchQuery.toLowerCase())
    )
    : categoryProducts;

  // 404 fallback
  if (!category) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-7xl mb-6">🔧</div>
          <h1 className="text-4xl font-black text-brand-navy mb-3">
            Category Not Found
          </h1>
          <p className="text-slate-400 mb-8">
            The product category you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-wide rounded-xl bg-brand-blue text-white hover:bg-brand-navy transition-all"
          >
            <ArrowLeft className="size-4" />
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const heroBgSrc = (category.heroBg as any).src || category.heroBg;

  return (
    <div className="min-h-screen bg-background font-sans text-brand-navy selection:bg-brand-blue/20 selection:text-brand-navy">
      <Header />

      {/* ── Hero with Background Image ─────────────────────────── */}
      <section className="relative overflow-hidden min-h-[380px] lg:min-h-[440px] flex items-end">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={heroBgSrc}
            alt={category.title}
            className="w-full h-full object-cover"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/75 to-brand-navy/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent" />
        </div>

        {/* Blueprint grid over the hero */}
        <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 lg:px-12 pb-12 pt-20">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-6 text-sm text-white/50">
            <Link
              href="/"
              className="hover:text-white transition-colors font-medium"
            >
              Home
            </Link>
            <ChevronDown className="size-3 -rotate-90" />
            <Link
              href="/products"
              className="hover:text-white transition-colors font-medium"
            >
              Products
            </Link>
            <ChevronDown className="size-3 -rotate-90" />
            <span className="text-white font-semibold">{category.title}</span>
          </div>

          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-brand-blue" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
              / {category.tag}
            </span>
          </div>

          <h1 className="text-4xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] mb-4 uppercase">
            {category.title}
          </h1>

          <p className="text-white/70 text-base lg:text-lg max-w-2xl leading-relaxed mb-6">
            {category.longDescription}
          </p>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-6">
            {[
              {
                icon: Package,
                label: "Products",
                value: `${categoryProducts.length} Items`,
              },
              { icon: Ruler, label: "Sizes", value: category.sizes },
              { icon: Atom, label: "Material", value: category.material },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2.5"
              >
                <Icon className="size-4 text-brand-blue" strokeWidth={2} />
                <div>
                  <div className="text-[9px] uppercase tracking-widest text-white/40 font-bold">
                    {label}
                  </div>
                  <div className="text-sm font-black text-white leading-tight">
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Product Grid ──────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-b from-white to-slate-50 relative">
        <div className="absolute inset-0 blueprint-dots pointer-events-none" />

        <div className="relative container mx-auto px-6 lg:px-12">
          {/* Toolbar */}
          <div className="flex flex-wrap justify-between items-center gap-4 mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-brand-navy">
                {category.title}
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Showing {searchedProducts.length} of {categoryProducts.length}{" "}
                products
              </p>
            </div>

            {/* Search + back */}
            <div className="flex gap-3 items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:border-brand-blue/40 focus:ring-2 focus:ring-brand-blue/10 outline-none transition-all w-56"
                />
              </div>

              <Link
                href="/products"
                className="flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide rounded-xl border border-brand-blue/20 text-brand-blue bg-brand-sky/10 hover:bg-brand-blue hover:text-white transition-all duration-300"
              >
                <ArrowLeft className="size-3.5" />
                All Products
              </Link>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {searchedProducts.map((product, i) => (
              <Link
                key={product.id}
                href={`/products/${categorySlug}/${product.id}`}
                className="group relative bg-white rounded-2xl border border-slate-200/80 hover:border-brand-blue/60 hover:shadow-md transition-all duration-300 overflow-hidden block"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {/* Minimal hover overlay */}
                <div className="absolute inset-0 bg-slate-50/0 group-hover:bg-slate-50/30 transition-colors duration-300" />

                {/* Image */}
                <div className="relative w-full aspect-square bg-slate-50/80 overflow-hidden border-b border-slate-100">
                  <img
                    src={(product.image as any).src || product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-contain p-5 group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  {/* Tag badge */}
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md font-mono text-[9px] uppercase tracking-widest text-slate-500 border border-white/70 shadow-sm">
                    {product.type}
                  </div>
                </div>

                {/* Info */}
                <div className="relative p-4">
                  <h3 className="font-black text-sm mb-1.5 text-brand-navy group-hover:text-brand-blue transition-colors duration-300 leading-tight">
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      {product.material}
                    </span>
                    <span className="text-slate-200">·</span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      {product.size}
                    </span>
                  </div>

                  <span className="w-full py-2.5 bg-slate-50 text-slate-500 rounded-lg font-bold text-[10px] uppercase tracking-widest border border-transparent group-hover:border-brand-blue/20 group-hover:bg-brand-sky/20 group-hover:text-brand-blue transition-all duration-300 flex items-center justify-center gap-2">
                    View Details
                    <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Empty state */}
          {searchedProducts.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-black text-brand-navy mb-2">
                No products found
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Try adjusting your search criteria
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="px-6 py-3 text-[11px] font-bold uppercase tracking-wide rounded-xl border border-brand-blue/20 text-brand-blue bg-brand-sky/10 hover:bg-brand-blue hover:text-white transition-all duration-300"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
