/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { TESTIMONIALS_DATA } from "../data";
import { Quote, MessageSquare, ShieldAlert, Sparkles, Star } from "lucide-react";

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-20 bg-white" id="testimonials-section">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full uppercase tracking-wider">
            Histórias Reais de Sucesso
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight font-poppins">
            Histórias inspiradoras de transformação leve
          </h2>
          <p className="text-neutral-500 text-sm sm:text-base leading-relaxed">
            Veja como pais e mães reais conseguiram remodelar a rotina alimentar, o sono e a autoestima de seus filhos sem restrições severas.
          </p>
        </div>

        {/* Desktop View: Tabs + Detailed Active Card / Mobile View: Stacked Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Tabs Selector on Left for large screens */}
          <div className="lg:col-span-4 space-y-3.5 hidden lg:block">
            {TESTIMONIALS_DATA.map((testimonial, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3.5 cursor-pointer ${
                  activeTab === index
                    ? "border-teal-500 bg-teal-50/10 shadow-xs"
                    : "border-neutral-100 hover:border-neutral-200 bg-neutral-50/50"
                }`}
              >
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover border border-neutral-200"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-xs text-slate-800 leading-none">{testimonial.name}</h4>
                  <p className="text-3xs text-neutral-400 mt-1">{testimonial.role}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Active Card Details / Mobile Layout */}
          <div className="lg:col-span-8 space-y-8 lg:space-y-0">
            {/* Desktop Dynamic Preview */}
            <div className="hidden lg:block bg-neutral-50/50 border border-neutral-100 p-8 rounded-3xl space-y-6 relative">
              <Quote className="absolute top-6 right-6 w-12 h-12 text-teal-600/10" />
              
              <div className="flex items-center gap-4">
                <img
                  src={TESTIMONIALS_DATA[activeTab].avatar}
                  alt={TESTIMONIALS_DATA[activeTab].name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex gap-0.5 text-amber-500 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                  <h3 className="font-bold text-base text-slate-800">{TESTIMONIALS_DATA[activeTab].name}</h3>
                  <p className="text-2xs text-neutral-400 font-semibold">{TESTIMONIALS_DATA[activeTab].role} • Filho de {TESTIMONIALS_DATA[activeTab].ageOfChild}</p>
                </div>
              </div>

              {/* Transformation visual before vs after block */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-2xl border border-neutral-100 space-y-1">
                  <span className="text-3xs uppercase font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-md inline-block">Antes do Guia</span>
                  <p className="text-2xs sm:text-xs text-slate-600 leading-relaxed font-medium">
                    {TESTIMONIALS_DATA[activeTab].before}
                  </p>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-teal-100 space-y-1">
                  <span className="text-3xs uppercase font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md inline-block">Depois do Guia</span>
                  <p className="text-2xs sm:text-xs text-slate-600 leading-relaxed font-semibold">
                    {TESTIMONIALS_DATA[activeTab].after}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed bg-white p-5 rounded-2xl border border-neutral-100">
                &ldquo;{TESTIMONIALS_DATA[activeTab].quote}&rdquo;
              </p>
            </div>

            {/* Mobile Stacked Testimonials (shown only on mobile) */}
            <div className="block lg:hidden space-y-6">
              {TESTIMONIALS_DATA.map((testimonial, idx) => (
                <div key={idx} className="bg-neutral-50/50 border border-neutral-100 p-6 rounded-3xl space-y-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border border-neutral-200"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-sm text-slate-800">{testimonial.name}</h4>
                      <p className="text-3xs text-neutral-400">{testimonial.role} • Filho de {testimonial.ageOfChild}</p>
                    </div>
                  </div>

                  <p className="text-xs italic text-slate-700 leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>

                  <div className="grid grid-cols-1 gap-2 pt-2">
                    <div className="p-3 bg-white rounded-xl border border-neutral-100">
                      <span className="text-4xs uppercase font-bold text-rose-500 block mb-1">Antes</span>
                      <p className="text-3xs text-slate-600 font-medium">
                        {testimonial.before}
                      </p>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-teal-100">
                      <span className="text-4xs uppercase font-bold text-teal-600 block mb-1">Depois</span>
                      <p className="text-3xs text-slate-600 font-semibold">
                        {testimonial.after}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
