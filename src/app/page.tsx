/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ShieldCheck,
  FlaskConical,
  Factory,
  Wrench,
  Globe,
  Mail,
  Phone,
  Award,
  Settings,
  Droplets,
  Target,
  Layers,
  Zap,
} from "lucide-react";

import Image from "next/image";
import colAdapterAll from "@/assets/Finals/Column Adapter/ALLL.png";
import valveAll from "@/assets/Finals/Valve/50mm/1.png";
import elbow from "@/assets/Finals/Pipe Fitting/Elbow/2.png";
import factoryMachineryHero from "@/assets/trivo_product_showcase.png";
import logoIcon from "@/assets/trivo_logo_icon.png";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { categories } from "@/app/products/data";

const slides = [
  {
    eyebrow: "Precision Borehole Systems",
    titleA: "Column",
    titleB: "Adapters",
    copy: "Precision-machined stainless steel column adapters designed for reliable borehole connections, high pressures, and durable industrial flow integrations.",
    image: colAdapterAll,
  },
  {
    eyebrow: "High-Durability Flow Joints",
    titleA: "Stainless Steel",
    titleB: "Pipe Fittings",
    copy: "Premium investment-casted elbows, tees, unions, and nipples manufactured from premium-grade SS 304/CF8 for maximum chemical resistance.",
    image: elbow,
  },
  {
    eyebrow: "Precision Shutoff Control",
    titleA: "Two-Piece Full",
    titleB: "Ball Valves",
    copy: "High-integrity stainless steel ball valves with Teflon (PTFE) seats, designed for zero-leak service across water and chemical lines.",
    image: valveAll,
  },
];

export default function Index() {
  const [active, setActive] = useState(0);
  const [gaugeValue, setGaugeValue] = useState(72);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % slides.length), 8500);
    return () => clearInterval(id);
  }, []);

  // Soft gauge oscillation for interactive flow dashboard visual effect
  useEffect(() => {
    const gaugeInterval = setInterval(() => {
      setGaugeValue((v) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const next = v + delta;
        return next < 65 ? 65 : next > 82 ? 82 : next;
      });
    }, 1500);
    return () => clearInterval(gaugeInterval);
  }, []);

  const slide = slides[active];

  // Touch swipe support for mobile slider
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);
  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  }, []);
  const handleTouchEnd = useCallback(() => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setActive((a) => (a + 1) % slides.length);
      } else {
        setActive((a) => (a - 1 + slides.length) % slides.length);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-brand-navy selection:bg-brand-blue/20 selection:text-brand-navy">
      <Header />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden water-hero-bg blueprint-grid min-h-[100svh] md:min-h-[720px] flex flex-col justify-center border-b border-slate-200">

        {/* Vector Schematic blueprint lines overlay (Cool Industrial Vibe) */}
        <div aria-hidden className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <line x1="10%" y1="20%" x2="90%" y2="20%" stroke="var(--color-brand-blue)" strokeWidth="1" strokeDasharray="5,5" />
            <line x1="30%" y1="0%" x2="30%" y2="100%" stroke="var(--color-brand-blue)" strokeWidth="1" strokeDasharray="5,5" />
            <line x1="75%" y1="0%" x2="75%" y2="100%" stroke="var(--color-brand-blue)" strokeWidth="1" strokeDasharray="5,5" />
            <circle cx="30%" cy="20%" r="8" fill="none" stroke="var(--color-brand-blue)" strokeWidth="2" />
            <circle cx="75%" cy="60%" r="24" fill="none" stroke="var(--color-brand-blue)" strokeWidth="1" />
            <circle cx="75%" cy="60%" r="12" fill="none" stroke="var(--color-brand-blue)" strokeWidth="1" strokeDasharray="2,2" />
            <path d="M 30% 20% Q 50% 50% 75% 60%" fill="none" stroke="var(--color-brand-blue)" strokeWidth="1.5" strokeDasharray="4,4" />
          </svg>
        </div>

        {/* Animated fluid float bubbles/particles */}
        <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute bottom-20 left-10 w-4 h-4 rounded-full bg-brand-blue/30 blur-[1px] animate-bubble-1" />
          <div className="absolute bottom-40 right-24 w-6 h-6 rounded-full bg-brand-sky/20 blur-[1px] animate-bubble-2" />
          <div className="absolute top-48 left-1/3 w-3 h-3 rounded-full bg-brand-water/25 blur-[1px] animate-bubble-3" />
          <div className="absolute bottom-60 left-1/4 w-5 h-5 rounded-full bg-brand-sky/20 blur-[1px] animate-bubble-1" style={{ animationDelay: "-3s" }} />
          <div className="absolute top-32 right-1/3 w-4 h-4 rounded-full bg-brand-blue/15 blur-[1px] animate-bubble-2" style={{ animationDelay: "-6s" }} />
        </div>

        {/* Backdrop Glow Circles */}
        <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -bottom-20 right-0 w-[600px] h-[600px] rounded-full bg-brand-blue/10 blur-[90px] animate-water-drift" />
          <div className="absolute -bottom-40 right-1/4 w-[450px] h-[450px] rounded-full bg-brand-sky/15 blur-[70px] animate-water-drift-slow" />
        </div>

        {/* Main hero grid */}
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-12 items-center gap-2 sm:gap-8 lg:gap-12 pt-24 pb-12 sm:pt-32 sm:pb-20 flex-1">
          {/* ── Left: Brand info (Trivo style + Gradient text) ── */}
          <div key={`text-${active}`} className="col-span-12 lg:col-span-5 z-10 animate-slide-fade">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
              <div className="h-px w-5 sm:w-8 bg-brand-blue" />
              <span className="text-brand-blue font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em]">
                {slide.eyebrow}
              </span>
            </div>

            {/* Title with Gradient Text */}
            <h1 className="text-[1.7rem] sm:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight mb-1 sm:mb-5 text-brand-navy">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-navy via-brand-blue to-cyan-500">
                {slide.titleA}
              </span>
              <br />
              <span className="text-brand-blue/35 font-extrabold">{slide.titleB}</span>
            </h1>

            <p className="text-[11px] sm:text-sm lg:text-base text-slate-500 max-w-sm mb-2 sm:mb-7 leading-relaxed line-clamp-2 sm:line-clamp-none">
              {slide.copy}
            </p>
          </div>

          {/* ── Right: Product image with wireframe gears and water ripple glow ── */}
          <div className="col-span-12 lg:col-span-7 relative flex justify-center items-center mt-1 sm:mt-0">
            {/* slide dots */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex flex-row gap-2 z-20 sm:flex-col sm:gap-3 sm:-left-2 sm:bottom-auto sm:left-auto sm:-left-2 lg:-left-6 sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`transition-all rounded-full animate-swipe-hint ${i === active
                    ? "h-2.5 w-7 sm:w-2.5 sm:h-8 bg-brand-blue shadow-lg shadow-brand-blue/40"
                    : "w-2 h-2 bg-slate-300 hover:bg-brand-blue/60"
                    }`}
                />
              ))}
            </div>

            <div className="relative w-full max-w-[260px] sm:max-w-md md:max-w-2xl mx-auto">
              {/* Spinning technical outline circle behind images (Highly Aesthetic) */}
              <div className="absolute -inset-4 sm:-inset-10 border border-brand-blue/10 rounded-full animate-rotate-slow pointer-events-none flex items-center justify-center">
                <div className="w-[102%] h-[102%] border border-dashed border-brand-blue/5 rounded-full" />
                <div className="absolute w-2 h-2 bg-brand-blue/40 rounded-full top-0 left-1/2 -translate-x-1/2" />
                <div className="absolute w-2 h-2 bg-brand-sky/40 rounded-full bottom-0 left-1/2 -translate-x-1/2" />
              </div>

              {/* Water splash rings behind image */}
              <div className="absolute -inset-3 sm:-inset-6 rounded-full bg-gradient-to-br from-brand-blue/20 via-brand-sky/10 to-transparent blur-2xl animate-water-drift-slow" />
              <div className="absolute -inset-1 sm:-inset-3 rounded-3xl bg-gradient-to-br from-brand-blue/10 to-brand-sky/5 blur-lg" />

              {/* Main product image slider with 3D perspective transition */}
              <div
                className="relative w-full aspect-square sm:aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-2xl shadow-brand-blue/15 animate-pulse-glow flex items-center justify-center [perspective:1200px]"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {slides.map((s, index) => {
                  const isActive = index === active;
                  const isPast = index < active;
                  const isFuture = index > active;

                  // Setup 3D transform strings
                  let transformStyles = "translateZ(-200px) rotateY(45deg) scale(0.95)";
                  if (isActive) {
                    transformStyles = "translateX(0) translateZ(0) rotateY(0) scale(1)";
                  } else if (isPast) {
                    transformStyles = "translateX(-100%) translateZ(-150px) rotateY(35deg) scale(0.95)";
                  } else if (isFuture) {
                    transformStyles = "translateX(100%) translateZ(-150px) rotateY(-35deg) scale(0.95)";
                  }

                  return (
                    <div
                      key={index}
                      className={`absolute inset-0 flex items-center justify-center p-4 sm:p-8 md:p-12 bg-white transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${isActive
                        ? "opacity-100 z-10 pointer-events-auto"
                        : "opacity-0 z-0 pointer-events-none"
                        }`}
                      style={{
                        transform: transformStyles,
                      }}
                    >
                      <img
                        src={(s.image as any).src || s.image}
                        alt={`${s.titleA} ${s.titleB}`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  );
                })}
                {/* Water shimmer overlay */}
                <div className="absolute inset-0 animate-shimmer opacity-10 pointer-events-none z-20" />
              </div>

              {/* Arrow controls */}
              <div className="absolute -bottom-4 sm:-bottom-6 left-2 sm:left-4 flex gap-1.5 sm:gap-2">
                <button
                  onClick={() => setActive((a) => (a - 1 + slides.length) % slides.length)}
                  className="size-8 sm:size-10 grid place-items-center bg-white border border-brand-blue/20 rounded-lg sm:rounded-xl hover:bg-brand-sky/20 hover:text-brand-blue hover:border-brand-blue/30 transition-all shadow-sm"
                  aria-label="Previous"
                >
                  <ChevronLeft className="size-3.5 sm:size-4" />
                </button>
                <button
                  onClick={() => setActive((a) => (a + 1) % slides.length)}
                  className="size-8 sm:size-10 grid place-items-center bg-white border border-brand-blue/20 rounded-lg sm:rounded-xl hover:bg-brand-sky/20 hover:text-brand-blue hover:border-brand-blue/30 transition-all shadow-sm"
                  aria-label="Next"
                >
                  <ChevronRight className="size-3.5 sm:size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Who We Are ────────────────────────────────────────────── */}
      <section id="about" className="py-28 bg-white relative overflow-hidden">
        <div className="absolute inset-0 blueprint-dots pointer-events-none" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left: Factory image with overlaid stat */}
            <div className="relative group">
              <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-brand-blue/25 pointer-events-none" />
              <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-brand-blue/25 pointer-events-none" />

              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-brand-blue/10 border border-slate-200">
                <img
                  src={factoryMachineryHero.src}
                  alt="TRIVO VALVE Showcase"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 block"
                />
              </div>
            </div>

            {/* Right: Copy */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <div className="h-px w-6 bg-brand-blue" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                  / Who We Are
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight mb-6 text-brand-navy leading-[1.1]">
                Precision-Crafted Pipe
                <br />
                Fittings for Every
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-cyan-500">
                  Industry.
                </span>
              </h2>
              <p className="text-slate-500 leading-relaxed mb-8 max-w-lg">
                TRIVO VALVE manufactures investment-casted stainless steel fittings, column adapters, and ball valves from our facility in Gujarat, India. Every component is precision-machined from SS 304/CF8 grade steel, 100% PMI and pressure tested.
              </p>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {[
                  { v: "110+", l: "Product Variants" },
                  { v: "100%", l: "Spark & Hydro Tested" },
                  { v: "ISO", l: "9001:2015 Certified" },
                  // { v: "ASTM", l: "F1545 Compliant" },
                ].map((s) => (
                  <div key={s.l} className="flex items-center gap-3 group">
                    <div className="text-2xl font-black text-brand-navy group-hover:text-brand-blue transition-colors leading-none">
                      {s.v}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold leading-tight">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Product Categories ────────────────────────────────────── */}
      <section id="products" className="py-24 bg-gradient-to-b from-white to-slate-50 relative">
        <div className="absolute inset-0 blueprint-dots pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-wrap justify-between items-end gap-6 mb-16">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px w-6 bg-brand-blue" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                  / Portfolio
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight mb-4 text-brand-navy">
                Core Product Categories
              </h2>
              <p className="text-slate-500 leading-relaxed">
                High-integrity lined fluid handling components for pharmaceutical, chemical and
                process industries.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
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

      {/* ── How We Build ─────────────────────────────────────────── */}
      <section id="process" className="py-28 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="absolute inset-0 blueprint-dots pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div className="max-w-lg">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px w-6 bg-brand-blue" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                  / Our Process
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-brand-navy leading-[1.1]">
                From Melt to
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-cyan-500">
                  Masterpiece.
                </span>
              </h2>
            </div>
            <p className="text-slate-500 max-w-sm text-sm leading-relaxed lg:text-right">
              Every fitting passes through four stages of precision before it leaves our facility.
            </p>
          </div>

          {/* Process timeline strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                icon: Target,
                title: "Design",
                desc: "3D CAD modelling and FEA stress analysis to optimise flow geometry before any metal is poured."
              },
              {
                num: "02",
                icon: Factory,
                title: "Casting",
                desc: "Investment casting from premium SS 304/CF8 melt — no porosity, uniform wall thickness throughout."
              },
              {
                num: "03",
                icon: Wrench,
                title: "Machining",
                desc: "CNC threading and finishing to ±0.05 mm tolerance for perfect BSPT/NPT thread engagement."
              },
              {
                num: "04",
                icon: ShieldCheck,
                title: "Testing",
                desc: "100% hydrostatic pressure test, PMI verification, and high-voltage spark inspection on every unit."
              },
            ].map(({ num, icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="relative bg-slate-50/80 hover:bg-white border border-slate-200/80 hover:border-brand-blue/30 rounded-2xl p-7 hover:shadow-xl transition-all duration-300 group"
              >
                {/* Step number watermark */}
                <span className="absolute top-4 right-5 text-4xl font-black font-mono text-slate-100 group-hover:text-brand-blue/10 transition-colors select-none">
                  {num}
                </span>

                <div className="w-10 h-10 rounded-xl bg-brand-blue/8 group-hover:bg-brand-blue flex items-center justify-center mb-5 transition-all duration-300">
                  <Icon className="size-5 text-brand-blue group-hover:text-white transition-colors" />
                </div>

                <h4 className="font-black text-base text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                  {title}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {desc}
                </p>

                {/* Connector line (hidden on last card and mobile) */}
                {i < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-brand-blue/20" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Industries ────────────────────────────────────────────── */}
      <section id="industries" className="py-24 bg-white relative">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-slate-50 to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-2xl mb-16">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-6 bg-brand-blue" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                / Industries Served
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-brand-navy leading-tight">
              Built for the harshest
              <br />
              process environments.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: FlaskConical,
                title: "Chemical Processing",
                copy: "Sulfuric, hydrochloric, nitric and HF service.",
              },
              {
                icon: Factory,
                title: "Pharmaceuticals",
                copy: "Sanitary fluoropolymer lined pipework and reactors.",
              },
              {
                icon: Wrench,
                title: "Fertilizers & Dyes",
                copy: "Heavy slurry handling with abrasion-grade lining.",
              },
              {
                icon: ShieldCheck,
                title: "Pulp & Paper",
                copy: "Chlorine bleaching lines and recovery circuits.",
              },
            ].map(({ icon: Icon, title, copy }) => (
              <div
                key={title}
                className="group bg-slate-50/50 hover:bg-white p-8 rounded-3xl border border-slate-100 hover:border-brand-blue/20 hover:shadow-xl hover:shadow-brand-blue/5 transition-all duration-500 cursor-default"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-blue/8 flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
                  <Icon
                    className="size-6 text-brand-blue group-hover:text-white transition-colors"
                    strokeWidth={1.5}
                  />
                </div>
                <h4 className="font-black text-lg mb-2 text-brand-navy group-hover:text-brand-blue transition-colors">
                  {title}
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed transition-colors">
                  {copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
