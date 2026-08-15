import { Download } from 'lucide-react';
import React from 'react';

export default function BrochureButton() {
  return (
    <div className="fixed top-1/2 right-0 -translate-y-1/2 z-50">
      <a
        href="/ADAPTOR%20BROCURE%20_5225.pdf"
        download="ADAPTOR_BROCHURE.pdf"
        className="bg-[#00994d] hover:bg-emerald-700 text-white rounded-l-2xl py-6 px-2 flex flex-col items-center gap-4 shadow-xl transition-all duration-300"
      >
        <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 bg-brand-cta text-white py-6 px-2.5 rounded-l-xl cursor-pointer flex-col items-center gap-2 hover:brightness-110 transition-all shadow-lg z-30">
          <span className="[writing-mode:vertical-lr] rotate-180 uppercase text-[11px] font-bold tracking-widest">
            Download Brochure
          </span>
          <Download className="size-4 mt-1" />
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
          />
        </svg>
      </a>
    </div>
  );
}
