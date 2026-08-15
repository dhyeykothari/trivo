/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Globe,
  ArrowRight,
  MessageSquare,
  Building2,
  Headphones,
  CheckCircle2,
  ChevronDown,
  Loader2,
  AlertCircle,
} from "lucide-react";

import factoryMachineryHero from "@/assets/factory_machinery_hero.png";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/* ── Contact Info Cards ───────────────────────────────────── */
const contactCards = [
  {
    icon: Building2,
    title: "Visit Our Facility",
    lines: ["G 1509, Road-E, Gate No. 2,", "GIDC METODA, Rajkot - 360021, (Gujarat)"],
    action: { label: "Get Directions", href: "https://maps.app.goo.gl/E387qqgBM2VnBhnG8?g_st=iw" },
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 99092 25245", "+91 99242 52545"],
    action: { label: "Call Now", href: "tel:+919909225245" },
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["Info@trivovalve.com", "For enquiries & quotations"],
    action: { label: "Send Email", href: "mailto:Info@trivovalve.com" },
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to send message. Please try again.";
      setError(message);
      setTimeout(() => setError(null), 5000);
    } finally {
      setSending(false);
    }
  };


  return (
    <div className="min-h-screen bg-background font-sans text-brand-navy selection:bg-brand-blue/20 selection:text-brand-navy">
      <Header />

      {/* ── Hero Banner ───────────────────────────────────────── */}
      <section className="relative overflow-hidden min-h-[380px] md:min-h-[460px] flex items-end">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={(factoryMachineryHero as any).src || factoryMachineryHero}
            alt="Contact Trivo Valve"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/60 to-brand-navy/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/70 to-transparent" />
        </div>

        {/* Blueprint grid */}
        <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />

        {/* Content */}
        <div className="relative container mx-auto px-6 lg:px-12 pb-16 pt-32 z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-10 bg-brand-blue" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue font-bold">
              / Contact Us
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] max-w-3xl mb-4">
            Let&apos;s Build{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-cyan-400">
              Something Great
            </span>{" "}
            Together
          </h1>
          <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
            Have a question, need a custom quote, or want to discuss a project? Our team of engineers and sales professionals are here to help you find the perfect solution.
          </p>
        </div>
      </section>

      {/* ── Contact Cards ─────────────────────────────────────── */}
      <section className="relative -mt-8 z-20 pb-8">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {contactCards.map(({ icon: Icon, title, lines, action }) => (
              <div
                key={title}
                className="group bg-white border border-slate-200/80 hover:border-brand-blue/30 rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-xl hover:shadow-brand-blue/8 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-blue/8 group-hover:bg-brand-blue flex items-center justify-center mb-5 transition-all duration-300">
                  <Icon className="size-6 text-brand-blue group-hover:text-white transition-colors" strokeWidth={1.8} />
                </div>
                <h3 className="font-black text-lg text-brand-navy mb-3 group-hover:text-brand-blue transition-colors">
                  {title}
                </h3>
                <div className="space-y-1 flex-1">
                  {lines.map((line, i) => (
                    <p key={i} className="text-sm text-slate-500 leading-relaxed font-medium">
                      {line}
                    </p>
                  ))}
                </div>
                {action && (
                  <a
                    href={action.href}
                    target={action.href.startsWith("http") ? "_blank" : undefined}
                    rel={action.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue mt-5 group-hover:gap-2.5 transition-all"
                  >
                    {action.label}
                    <ArrowRight className="size-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main Contact Section — Form + Map ─────────────────── */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-dots pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* ── Left: Contact Form (3/5 width) ── */}
            <div className="lg:col-span-3">
              <div className="flex items-center gap-2 mb-5">
                <div className="h-px w-6 bg-brand-blue" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-blue font-bold">
                  / Send a Message
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-brand-navy leading-[1.1] mb-3">
                Get a Free{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-cyan-500">
                  Consultation
                </span>
              </h2>
              <p className="text-slate-500 leading-relaxed mb-10 max-w-lg">
                Fill out the form below and our technical team will get back to you within 24 hours with a tailored solution.
              </p>

              {/* Success message */}
              {submitted && (
                <div className="mb-8 flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 px-5 py-4 rounded-xl animate-slide-fade">
                  <CheckCircle2 className="size-5 shrink-0" />
                  <div>
                    <div className="font-bold text-sm">Message Sent Successfully!</div>
                    <div className="text-xs text-emerald-600/80">We&apos;ll get back to you within 24 hours.</div>
                  </div>
                </div>
              )}

              {/* Error message */}
              {error && (
                <div className="mb-8 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl animate-slide-fade">
                  <AlertCircle className="size-5 shrink-0" />
                  <div>
                    <div className="font-bold text-sm">Failed to Send</div>
                    <div className="text-xs text-red-600/80">{error}</div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-navy font-medium placeholder:text-slate-300 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Email Address <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-navy font-medium placeholder:text-slate-300 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 99092 25245"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-navy font-medium placeholder:text-slate-300 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Subject <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help you?"
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-navy font-medium placeholder:text-slate-300 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your requirements, specifications, or questions..."
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-white text-sm text-brand-navy font-medium placeholder:text-slate-300 focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2.5 bg-brand-blue text-white px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider hover:brightness-110 transition-all shadow-lg shadow-brand-blue/25 hover:shadow-xl hover:shadow-brand-blue/35 hover:-translate-y-0.5 duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:brightness-100"
                >
                  {sending ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Send className="size-4" />
                  )}
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            {/* ── Right: Map + Additional Info (2/5 width) ── */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              {/* Map embed */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg aspect-[4/3] lg:aspect-auto lg:h-[360px] bg-slate-100">
                <iframe
                  src="https://maps.google.com/maps?q=TRIVO%20VALVES%20%26%20ENGINEERING%20LLP.%2C%20GATE%20NO%3A-%202%2C%20ROAD%3A-%20E%2C%20GIDC%2C%20G-1509%2C%20Metoda%2C%20Rajkot%2C%20Gujarat%20360021&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Trivo Valve Location"
                  className="absolute inset-0"
                />
                {/* Map overlay card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/80">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-brand-blue flex items-center justify-center shrink-0">
                      <MapPin className="size-4 text-white" />
                    </div>
                    <div>
                      <div className="font-black text-sm text-brand-navy">Trivo Valve HQ</div>
                      <div className="text-xs text-slate-500 leading-relaxed mt-0.5">
                        G 1509, Road-E, Gate No. 2, GIDC METODA, Rajkot - 360021, (Gujarat)
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick contact sidebar cards */}
              <div className="bg-white border border-slate-200/80 rounded-2xl p-7 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/8 flex items-center justify-center">
                    <Headphones className="size-5 text-brand-blue" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="font-black text-sm text-brand-navy">Quick Support</div>
                    <div className="text-[10px] uppercase tracking-[0.15em] font-bold text-slate-400">Response within 24h</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <a href="tel:+919909225245" className="flex items-center gap-3 group">
                    <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-brand-blue/8 group-hover:border-brand-blue/20 transition-all">
                      <Phone className="size-4 text-slate-400 group-hover:text-brand-blue transition-colors" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-brand-navy group-hover:text-brand-blue transition-colors">+91 99092 25245</div>
                      <div className="text-[10px] text-slate-400 font-medium">Sales & Enquiries</div>
                    </div>
                  </a>
                  <a href="tel:+919924252545" className="flex items-center gap-3 group">
                    <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-brand-blue/8 group-hover:border-brand-blue/20 transition-all">
                      <Phone className="size-4 text-slate-400 group-hover:text-brand-blue transition-colors" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-brand-navy group-hover:text-brand-blue transition-colors">+91 99242 52545</div>
                      <div className="text-[10px] text-slate-400 font-medium">Technical Support</div>
                    </div>
                  </a>
                  <a href="mailto:Info@trivovalve.com" className="flex items-center gap-3 group">
                    <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-brand-blue/8 group-hover:border-brand-blue/20 transition-all">
                      <Mail className="size-4 text-slate-400 group-hover:text-brand-blue transition-colors" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-brand-navy group-hover:text-brand-blue transition-colors">Info@trivovalve.com</div>
                      <div className="text-[10px] text-slate-400 font-medium">Email Support</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-8 bg-brand-blue" />
              <span className="font-mono text-xm uppercase tracking-[0.25em] text-brand-blue font-bold">
                / Explore Our Products
              </span>
              <div className="h-px w-8 bg-brand-blue" />
            </div>
            <p className="text-slate-500 leading-relaxed mb-10 max-w-lg mx-auto">
              Browse our complete catalogue of precision-engineered stainless steel fittings, column adapters, and ball valves.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 bg-brand-blue text-white px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider hover:brightness-110 transition-all shadow-lg shadow-brand-blue/25 hover:shadow-xl hover:shadow-brand-blue/35 hover:-translate-y-0.5 duration-300"
              >
                Browse Products
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 bg-white text-brand-navy px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider border border-slate-200 hover:border-brand-blue/30 hover:text-brand-blue transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 duration-300"
              >
                About Us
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
