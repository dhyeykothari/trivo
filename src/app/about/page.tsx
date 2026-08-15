/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  Eye,
  Target,
  Gem,
  Zap,
  ShieldCheck,
  Settings,
  Globe,
  Award,
  Users,
  Truck,
  Factory,
  FlaskConical,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import factoryMachineryHero from "@/assets/factory_machinery_hero.png";
import colAdapterFactory from "@/assets/column_adapters_factory_bg.png";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

/* ── Animated Counter Hook ─────────────────────────────────── */
function useCountUp(end: number, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!startOnView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, startOnView]);

  return { count, ref };
}

/* ── Data ──────────────────────────────────────────────────── */
const stats = [
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 110, suffix: "+", label: "Product Variants" },
  { value: 100000, suffix: "+", label: "Units Delivered" },
  { value: 7, suffix: "+", label: "Industries Served" },
];

const visionCards = [
  {
    icon: Eye,
    title: "Vision",
    desc: "To be the most trusted name in precision-engineered stainless steel fluid handling systems across India and globally — setting the benchmark for quality, durability, and innovation in every fitting we craft.",
    color: "from-brand-blue to-cyan-500",
  },
  {
    icon: Target,
    title: "Mission",
    desc: "Our mission is to deliver zero-compromise pipe fittings, column adapters, and ball valves — manufactured with cutting-edge investment casting, rigorous quality controls, and a relentless pursuit of customer satisfaction.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Gem,
    title: "Core Values",
    desc: "Integrity, precision, and excellence are the cornerstones of everything we do. We believe in transparent partnerships, sustainable manufacturing practices, and continuous innovation to exceed expectations.",
    color: "from-blue-600 to-indigo-600",
  },
  {
    icon: Zap,
    title: "Our Strength",
    desc: "With a state-of-the-art manufacturing facility in Gujarat, in-house CNC machining, 100% hydrostatic testing on every unit, and a team of seasoned metallurgical engineers — we deliver industrial-grade reliability at scale.",
    color: "from-indigo-600 to-brand-blue",
  },
];

const whyChooseUs = [
  {
    icon: ShieldCheck,
    title: "Innovative Solutions for Every Industry",
    desc: "From chemical processing to pharmaceutical plants, our custom-engineered fittings solve the toughest fluid handling challenges with corrosion-resistant SS 304/CF8 and PTFE-lined solutions.",
  },
  {
    icon: Settings,
    title: "Precision Engineering at Its Best",
    desc: "Every product is CNC-machined to ±0.05 mm tolerance, ensuring perfect BSPT/NPT thread engagement and zero-leak performance under the most demanding operating conditions.",
  },
  {
    icon: Factory,
    title: "Transforming Manufacturing with Technology",
    desc: "Our investment casting facility uses advanced 3D CAD modelling, FEA stress analysis, and automated quality inspection to deliver consistent, world-class products at scale.",
  },
  // {
  //   icon: Award,
  //   title: "Commitment to Sustainable Quality",
  //   desc: "ISO 9001:2015 certified and ASTM F1545 compliant. Every fitting undergoes hydrostatic pressure testing, PMI verification, and high-voltage spark inspection before dispatch.",
  // },
  {
    icon: Users,
    title: "Tailored Solutions for Your Business Needs",
    desc: "We work closely with engineering teams to develop customized fittings, adapters, and valve assemblies — optimised for your exact specifications, pressures, and chemical environments.",
  },
  {
    icon: Truck,
    title: "Driven by Expertise and Passion",
    desc: "With over 5 years of manufacturing heritage and a dedicated team of metallurgical experts, we bring unmatched domain knowledge and passion to every product we deliver.",
  },
];

export default function AboutPage() {
  /* ── Counter refs ── */
  const s0 = useCountUp(stats[0].value, 2200);
  const s1 = useCountUp(stats[1].value, 2200);
  const s2 = useCountUp(stats[2].value, 2500);
  const s3 = useCountUp(stats[3].value, 1800);
  const counters = [s0, s1, s2, s3];

  return (
    <div className="min-h-screen bg-background font-sans text-brand-navy selection:bg-brand-blue/20 selection:text-brand-navy">
      <Header />

      {/* ── Hero Banner ───────────────────────────────────────── */}
      <section className="relative overflow-hidden min-h-[420px] md:min-h-[520px] flex items-end">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={(factoryMachineryHero as any).src || factoryMachineryHero}
            alt="Trivo Valve Manufacturing Facility"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/60 to-brand-navy/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/70 to-transparent" />
        </div>

        {/* Blueprint grid overlay */}
        <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />

        {/* Content */}
        <div className="relative container mx-auto px-6 lg:px-12 pb-16 pt-32 z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-blue" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue font-bold">
              / About Trivo Valve
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] max-w-3xl mb-4">
            With Years of Expertise, We Deliver{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-cyan-400">
              Precision & Reliability.
            </span>
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            As a trusted brand, Trivo Valve delivers premium stainless steel pipe fittings designed for precision and durability. Crafted using advanced techniques, our fittings are ideal for various industrial applications, ensuring seamless performance within critical safety envelopes.
          </p>
        </div>
      </section>

      {/* ── Stats Counter Bar ─────────────────────────────────── */}
      <section className="relative bg-white border-y border-slate-200 py-12 sm:py-16">
        <div className="absolute inset-0 blueprint-dots pointer-events-none" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-slate-200">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                ref={counters[i].ref}
                className="flex flex-col items-center text-center px-4"
              >
                <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-blue leading-none tracking-tight mb-2 tabular-nums">
                  {counters[i].count.toLocaleString()}
                  <span className="text-brand-blue/60">{stat.suffix}</span>
                </div>
                <div className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-extrabold text-slate-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Guiding Principles — Vision / Mission / Values / Strength ── */}
      <section className="py-24 sm:py-32 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-dots pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-2xl mb-16">
            <div className="flex items-center gap-2 mb-5">
              <div className="h-px w-6 bg-brand-blue" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                / Guiding Principles
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-brand-navy leading-[1.1] mb-4">
              Our Principles &{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-cyan-500">
                Future Aspirations
              </span>
            </h2>
            <p className="text-slate-500 leading-relaxed max-w-xl">
              Trivo Valve is driven by a clear vision, a steadfast mission, and core values that shape every fitting we produce. Here&apos;s what guides us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {visionCards.map(({ icon: Icon, title, desc, color }, i) => (
              <div
                key={title}
                className="group relative bg-white border border-slate-200/80 hover:border-brand-blue/30 rounded-2xl p-8 sm:p-10 hover:shadow-2xl hover:shadow-brand-blue/8 transition-all duration-500 overflow-hidden"
              >
                {/* Top gradient accent line */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Large watermark number */}
                <span className="absolute top-4 right-6 text-7xl font-black font-mono text-slate-50 group-hover:text-brand-blue/5 transition-colors select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="flex items-start gap-5 relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shrink-0 shadow-lg shadow-brand-blue/15 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="size-7 text-white" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="font-black text-xl text-brand-navy mb-3 group-hover:text-brand-blue transition-colors">
                      {title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Company — Story Section ─────────────────────── */}
      <section className="py-24 sm:py-32 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="absolute inset-0 blueprint-dots pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Image with blueprint frame */}
            <div className="relative group">
              <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-brand-blue/20 pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-brand-blue/20 pointer-events-none" />

              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-brand-blue/10 border border-slate-200">
                <img
                  src={(colAdapterFactory as any).src || colAdapterFactory}
                  alt="Trivo Valve CNC Manufacturing"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent" />

                {/* Floating badge */}
                <div className="absolute bottom-5 right-5 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-xl shadow-lg">
                  <div className="text-lg font-black font-mono text-brand-blue leading-none">ISO</div>
                  <div className="text-2xl font-black text-brand-navy leading-none">9001:2015</div>
                  <div className="text-[8px] uppercase tracking-[0.15em] font-bold text-slate-400 mt-1">Certified Quality</div>
                </div>
              </div>
            </div>

            {/* Right: Company story */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <div className="h-px w-6 bg-brand-blue" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                  / Our Story
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-6 text-brand-navy leading-[1.1]">
                Crafting Industrial{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-cyan-500">
                  Excellence
                </span>{" "}
                Since 2021
              </h2>
              <p className="text-slate-500 leading-relaxed mb-6">
                Founded in 2021 in the industrial heartland of Gujarat, Trivo Valve has grown from a small precision workshop into one of India&apos;s most respected manufacturers of stainless steel pipe fittings, column adapters, and ball valves.
              </p>
              <p className="text-slate-500 leading-relaxed mb-8">
                Our state-of-the-art facility combines traditional investment casting expertise with modern CNC machining and automated quality inspection. Every product bearing the Trivo name undergoes 100% hydrostatic pressure testing, PMI verification, and spark inspection — ensuring zero-compromise reliability for the most demanding chemical and water-treatment applications.
              </p>

              {/* Key features list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Investment Casting SS 304/CF8",
                  "CNC Machined ±0.05mm",
                  "100% Hydro & Spark Tested",
                  // "ASTM F1545 Compliant",
                  // "PTFE / PFA Lined Options",
                  "5+ Years of Trust",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-slate-600 font-medium">
                    <CheckCircle2 className="size-4 text-brand-blue shrink-0" strokeWidth={2.5} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ─────────────────────────────────────── */}
      <section className="py-24 sm:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden border-t border-slate-100">
        <div className="absolute inset-0 blueprint-dots pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-3xl mb-16">
            <div className="flex items-center gap-2 mb-5">
              <div className="h-px w-6 bg-brand-blue" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                / Why Trivo Valve
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-brand-navy leading-[1.1] mb-4">
              Why We Are the Right Choice for{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-cyan-500">
                Your Industrial Needs
              </span>
            </h2>
            <p className="text-slate-500 leading-relaxed">
              Trivo Valve blends years of expertise, cutting-edge technology, and relentless quality commitment to deliver stainless steel fittings you can stake your operations on.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {whyChooseUs.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="group relative bg-white border border-slate-200/80 hover:border-brand-blue/30 rounded-2xl p-8 hover:shadow-xl hover:shadow-brand-blue/8 transition-all duration-500 overflow-hidden"
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/0 to-brand-sky/0 group-hover:from-brand-blue/[0.02] group-hover:to-brand-sky/[0.04] transition-all duration-500 rounded-2xl" />

                {/* Step watermark */}
                <span className="absolute top-3 right-4 text-5xl font-black font-mono text-slate-50 group-hover:text-brand-blue/5 transition-colors select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue/8 group-hover:bg-brand-blue flex items-center justify-center mb-6 transition-all duration-300">
                    <Icon className="size-6 text-brand-blue group-hover:text-white transition-colors" strokeWidth={1.8} />
                  </div>
                  <h4 className="font-black text-lg text-brand-navy mb-3 group-hover:text-brand-blue transition-colors leading-tight">
                    {title}
                  </h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ───────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 water-hero-bg" />
        <div className="absolute inset-0 blueprint-grid opacity-50 pointer-events-none" />

        {/* Glow orbs */}
        <div className="absolute -bottom-20 right-10 w-[400px] h-[400px] rounded-full bg-brand-blue/10 blur-[80px] pointer-events-none" />
        <div className="absolute -top-20 left-10 w-[300px] h-[300px] rounded-full bg-brand-sky/10 blur-[60px] pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-8 bg-brand-blue" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                / Get In Touch
              </span>
              <div className="h-px w-8 bg-brand-blue" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-brand-navy leading-[1.1] mb-6">
              Ready to{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-cyan-500">
                Partner With Us?
              </span>
            </h2>
            <p className="text-slate-500 leading-relaxed mb-10 max-w-lg mx-auto">
              Whether you need standard fittings or custom-engineered solutions, our team is ready to help you find the perfect fit for your industrial requirements.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 bg-brand-blue text-white px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider hover:brightness-110 transition-all shadow-lg shadow-brand-blue/25 hover:shadow-xl hover:shadow-brand-blue/35 hover:-translate-y-0.5 duration-300"
              >
                Contact Us
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 bg-white text-brand-navy px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider border border-slate-200 hover:border-brand-blue/30 hover:text-brand-blue transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 duration-300"
              >
                Browse Products
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
