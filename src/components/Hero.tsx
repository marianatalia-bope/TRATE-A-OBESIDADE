/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HERO_COPY } from "../data";
import { ShieldCheck, Heart, Sparkles, ArrowRight } from "lucide-react";

export default function Hero() {
  // Using the exact image path returned by the tool
  const mockupSrc = "/src/assets/images/ebook_mockup_1783100536729.jpg";

  return (
    <header className="relative overflow-hidden bg-radial from-neutral-50 via-white to-neutral-50/50 pt-6 pb-20 sm:pb-28 border-b border-neutral-100">
      {/* Decorative blurred circles for warmth */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-100/30 rounded-full filter blur-3xl -z-10 animate-pulse duration-5000" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-amber-50/50 rounded-full filter blur-3xl -z-10" />

      {/* Mini navbar */}
      <div className="max-w-7xl mx-auto px-4 mb-12 sm:mb-20 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="p-2 bg-teal-600 text-white rounded-xl shadow-xs font-bold text-base tracking-tight font-poppins">
            CS
          </span>
          <span className="font-bold text-slate-800 tracking-tight text-sm sm:text-base font-poppins">
            Crescer Saudável
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-800 rounded-full border border-amber-100/50 text-xs font-semibold">
          <Heart className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
          Acolhimento Familiar
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Center Column: Copy & Actions */}
          <div className="space-y-6">
            {/* Super Head */}
            <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 bg-neutral-100/80 text-neutral-600 rounded-full border border-neutral-200/50 text-xs font-medium max-w-full">
              <span className="flex-shrink-0 w-2 h-2 rounded-full bg-teal-500" />
              <span>{HERO_COPY.superHead}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight font-poppins">
              {HERO_COPY.headline}
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
              {HERO_COPY.subHeadline}
            </p>

            {/* CTA and Supporting elements */}
            <div className="space-y-4 pt-2">
              <a
                href="https://pay.kiwify.com.br/Mqs04N9"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto py-4 px-10 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-bold text-base sm:text-lg transition-all shadow-lg hover:shadow-teal-600/20 active:scale-98 flex items-center justify-center gap-2 group mx-auto cursor-pointer"
                id="hero-cta-btn"
              >
                {HERO_COPY.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Supporting Text */}
              <div className="flex items-center justify-center gap-2 text-xs text-neutral-500">
                <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{HERO_COPY.supportingText}</span>
              </div>
            </div>

            {/* Quick Benefits Badges */}
            <div className="pt-8 border-t border-neutral-100 grid grid-cols-3 gap-2 sm:gap-4 text-center max-w-lg mx-auto">
              <div className="space-y-1">
                <span className="text-teal-600 font-bold text-sm sm:text-base block">Sem Dietas</span>
                <span className="text-3xs sm:text-2xs text-neutral-400 leading-none">Comida saborosa e nutritiva</span>
              </div>
              <div className="space-y-1 border-x border-neutral-100 px-2 sm:px-4">
                <span className="text-teal-600 font-bold text-sm sm:text-base block">Sem Brigas</span>
                <span className="text-3xs sm:text-2xs text-neutral-400 leading-none">Hora da mesa pacífica</span>
              </div>
              <div className="space-y-1">
                <span className="text-teal-600 font-bold text-sm sm:text-base block">Sem Culpa</span>
                <span className="text-3xs sm:text-2xs text-neutral-400 leading-none">Abordagem acolhedora</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
