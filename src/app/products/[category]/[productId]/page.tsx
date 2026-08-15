/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { use, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  ShieldCheck,
  CheckCircle2,
  Droplets,
  ZoomIn,
  Package,
  Ruler,
  Atom,
  Send,
} from "lucide-react";
import { categories, allProducts } from "../../data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; productId: string }>;
}) {
  const { category: categorySlug, productId } = use(params);
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const category = categories.find((c) => c.id === categorySlug);
  const product = allProducts.find(
    (p) => p.id === productId && p.category === categorySlug
  );
  const relatedProducts = allProducts
    .filter((p) => p.category === categorySlug && p.id !== productId)
    .slice(0, 4);

  // Image src helper
  const getImgSrc = (img: any) => img?.src || img;

  // Gallery images
  const gallery = product?.gallery || (product ? [product.image] : []);



  // Keyboard navigation for lightbox
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight")
        setSelectedImage((p) => (p + 1) % gallery.length);
      if (e.key === "ArrowLeft")
        setSelectedImage((p) => (p - 1 + gallery.length) % gallery.length);
    },
    [lightboxOpen, gallery.length]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  // ── 404 Fallback ─────────────────────────────────────────────────
  if (!category || !product) {
    return (
      <div className="min-h-screen bg-background font-sans">
        <Header />
        <div className="flex items-center justify-center py-40">
          <div className="text-center">
            <div className="text-7xl mb-6">🔧</div>
            <h1 className="text-4xl font-black text-brand-navy mb-3">
              Product Not Found
            </h1>
            <p className="text-slate-400 mb-8">
              The product you&apos;re looking for doesn&apos;t exist.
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
        <Footer />
      </div>
    );
  }

  const heroBgSrc = getImgSrc(category.heroBg);

  return (
    <div className="min-h-screen bg-background font-sans text-brand-navy selection:bg-brand-blue/20 selection:text-brand-navy">
      <Header />

      {/* ── Hero Banner ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden min-h-[280px] lg:min-h-[340px] flex items-end">
        <div className="absolute inset-0">
          <img
            src={heroBgSrc}
            alt={category.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/80 to-brand-navy/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent" />
        </div>
        <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />

        <div className="relative z-10 container mx-auto px-6 lg:px-12 pb-10 pt-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-5 text-sm text-white/50 flex-wrap">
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
            <Link
              href={`/products/${categorySlug}`}
              className="hover:text-white transition-colors font-medium"
            >
              {category.title}
            </Link>
            <ChevronDown className="size-3 -rotate-90" />
            <span className="text-white font-semibold">{product.name}</span>
          </div>

          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-8 bg-brand-blue" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
              / {product.type}
            </span>
          </div>

          <h1 className="text-3xl lg:text-5xl font-black tracking-tight text-white leading-[1.1] mb-4 uppercase">
            {product.name}
          </h1>

          {/* Quick stat pills */}
          <div className="flex flex-wrap gap-4">
            {[
              { icon: Atom, label: "Material", value: product.material },
              { icon: Ruler, label: "Size", value: product.size },
              { icon: Package, label: "Type", value: product.type },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2"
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

      {/* ── Main Content ─────────────────────────────────────────── */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-white to-slate-50/50 relative">
        <div className="absolute inset-0 blueprint-dots pointer-events-none" />
        <div className="relative container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* ── Left Column: Image Gallery ─────────────────────── */}
            <div className="space-y-4">
              {/* Main Image */}
              <div
                className="relative aspect-square bg-white rounded-2xl border border-slate-200 overflow-hidden cursor-zoom-in group shadow-sm hover:shadow-lg transition-shadow duration-300"
                onClick={() => setLightboxOpen(true)}
              >
                <img
                  src={getImgSrc(gallery[selectedImage])}
                  alt={`${product.name} — View ${selectedImage + 1}`}
                  className="w-full h-full object-contain p-8 transition-all duration-500 group-hover:scale-105"
                />

                {/* Zoom overlay hint */}
                <div className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/5 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                    <ZoomIn className="size-5 text-brand-blue" />
                  </div>
                </div>

                {/* Image counter badge */}
                <div className="absolute top-4 right-4 bg-brand-navy/70 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1.5 rounded-full">
                  {selectedImage + 1} / {gallery.length}
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
                {gallery.map((img: any, i: number) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-xl border-2 overflow-hidden transition-all duration-300 ${
                      i === selectedImage
                        ? "border-brand-blue shadow-md shadow-brand-blue/20 ring-2 ring-brand-blue/20"
                        : "border-slate-200 hover:border-brand-blue/40 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={getImgSrc(img)}
                      alt={`${product.name} thumbnail ${i + 1}`}
                      className="w-full h-full object-contain p-1.5 bg-white"
                    />
                    {/* Active indicator bar */}
                    {i === selectedImage && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue animate-thumbnail-active" />
                    )}
                  </button>
                ))}
              </div>
              
              {/* Technical Drawing */}
              {product.drawing && (
                <div className="mt-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm overflow-hidden flex flex-col items-center">
                  <div className="w-full flex items-center gap-3 mb-6">
                    <div className="h-px w-6 bg-brand-blue" />
                    <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                      Technical Drawing
                    </h2>
                  </div>
                  <div className="bg-slate-50/50 rounded-xl p-4 w-full flex justify-center">
                    <img 
                      src={product.drawing} 
                      alt={`${product.name} Technical Drawing`} 
                      className="max-w-full h-auto object-contain max-h-[400px] mix-blend-multiply"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* ── Right Column: Product Info ──────────────────────── */}
            <div className="space-y-8">
              {/* Features Section */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px w-6 bg-brand-blue" />
                  <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                    Features
                  </h2>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                  <ul className="space-y-3">
                    {product.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed group/item"
                      >
                        <CheckCircle2 className="size-4 text-brand-blue mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Suitability Section */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px w-6 bg-brand-blue" />
                  <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                    Suitability
                  </h2>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                  <div className="flex flex-wrap gap-2.5">
                    {product.suitability.map((item, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-br from-brand-sky/10 to-brand-blue/5 border border-brand-blue/10 text-xs font-bold text-brand-navy hover:border-brand-blue/30 hover:shadow-sm hover:shadow-brand-blue/10 transition-all duration-300 cursor-default"
                      >
                        <Droplets className="size-3 text-brand-blue" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Specifications Table */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-px w-6 bg-brand-blue" />
                  <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                    Specifications
                  </h2>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gradient-to-r from-brand-navy to-brand-navy/90 text-white">
                          {product.specifications.headers.map((header, i) => (
                            <th
                              key={i}
                              className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider whitespace-nowrap"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {product.specifications.rows.map((row, rowIdx) => (
                          <tr
                            key={rowIdx}
                            className={`border-b border-slate-50 transition-colors hover:bg-brand-sky/5 ${
                              rowIdx % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                            }`}
                          >
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className="px-5 py-3 text-slate-600 font-medium whitespace-nowrap"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Enquiry CTA */}
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-brand-blue text-white rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-brand-navy hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg shadow-brand-blue/25 hover:shadow-brand-blue/40 animate-pulse-glow group/btn"
              >
                <Send className="size-4 group-hover/btn:translate-x-0.5 transition-transform" />
                Enquiry Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Products ──────────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-white border-t border-slate-100">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-6 bg-brand-blue" />
              <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                / You May Also Like
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {relatedProducts.map((rp) => (
                <Link
                  key={rp.id}
                  href={`/products/${categorySlug}/${rp.id}`}
                  className="group bg-white rounded-2xl border border-slate-200/80 hover:border-brand-blue/50 hover:shadow-md transition-all duration-300 overflow-hidden"
                >
                  <div className="aspect-square bg-slate-50/80 overflow-hidden border-b border-slate-100">
                    <img
                      src={getImgSrc(rp.image)}
                      alt={rp.name}
                      loading="lazy"
                      className="w-full h-full object-contain p-5 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-sm text-brand-navy group-hover:text-brand-blue transition-colors leading-tight mb-1">
                      {rp.name}
                    </h3>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        {rp.material}
                      </span>
                      <span className="text-slate-200">·</span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        {rp.size}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA Strip ────────────────────────────────────────────── */}
      <section className="py-14 bg-slate-50/50 border-t border-slate-100">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="relative bg-gradient-to-br from-white via-sky-50/40 to-brand-blue/5 rounded-3xl p-10 lg:p-14 overflow-hidden border border-slate-100 shadow-xl shadow-slate-100/50">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-blue/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-brand-water/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-blue" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue font-bold">
                    Custom Requirements
                  </span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-black tracking-tight text-brand-navy mb-3">
                  Need a custom specification?
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  We engineer custom fittings, valves, and adapters to your
                  exact specifications. Send us your requirements and receive a
                  technical quote within 48 hours.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white bg-brand-blue rounded-xl hover:bg-brand-blue/90 hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-lg shadow-brand-blue/20 group/btn"
              >
                Request Quote
                <ArrowRight className="size-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* ═════════════════════════════════════════════════════════════ */}
      {/* LIGHTBOX MODAL                                                */}
      {/* ═════════════════════════════════════════════════════════════ */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center animate-lightbox-in"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-brand-navy/95 backdrop-blur-md" />

          {/* Close button */}
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200"
            aria-label="Close lightbox"
          >
            <X className="size-6" />
          </button>

          {/* Image counter */}
          <div className="absolute top-7 left-6 z-10 text-white/60 text-sm font-mono font-bold">
            {selectedImage + 1} / {gallery.length}
          </div>

          {/* Main lightbox image */}
          <div
            className="relative z-10 max-w-5xl max-h-[75vh] w-full mx-6"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={getImgSrc(gallery[selectedImage])}
              alt={`${product.name} — Full view ${selectedImage + 1}`}
              className="w-full h-full max-h-[75vh] object-contain animate-lightbox-image drop-shadow-2xl"
            />
          </div>

          {/* Navigation arrows */}
          {gallery.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(
                    (p) => (p - 1 + gallery.length) % gallery.length
                  );
                }}
                className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all duration-200 hover:scale-110"
                aria-label="Previous image"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage((p) => (p + 1) % gallery.length);
                }}
                className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all duration-200 hover:scale-110"
                aria-label="Next image"
              >
                <ChevronRight className="size-6" />
              </button>
            </>
          )}

          {/* Lightbox thumbnail strip */}
          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2 overflow-x-auto max-w-[90vw] pb-1"
            onClick={(e) => e.stopPropagation()}
          >
            {gallery.map((img: any, i: number) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`flex-shrink-0 w-16 h-16 rounded-lg border-2 overflow-hidden transition-all duration-300 ${
                  i === selectedImage
                    ? "border-white shadow-lg shadow-white/20 scale-110"
                    : "border-white/20 opacity-50 hover:opacity-80 hover:border-white/40"
                }`}
              >
                <img
                  src={getImgSrc(img)}
                  alt={`Thumbnail ${i + 1}`}
                  className="w-full h-full object-contain p-1 bg-white/10 backdrop-blur-sm"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
