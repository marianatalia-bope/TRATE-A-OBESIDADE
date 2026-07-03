/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CONTRAST_REASONS } from "../data";
import { AlertCircle, CheckCircle2, ShieldCheck, Heart, TrendingUp } from "lucide-react";

export default function Contrast() {
  return (
    <section className="py-20 bg-neutral-50/50 border-t border-neutral-100" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full uppercase tracking-wider">
            Escolha Inteligente
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight font-poppins">
            Por que agir agora é a melhor escolha?
          </h2>
          <p className="text-neutral-500 text-sm sm:text-base leading-relaxed">
            Adiar o cuidado com a rotina e os hábitos do seu filho pode dificultar as coisas no futuro. Veja o impacto de escolher o direcionamento correto hoje:
          </p>
        </div>

        {/* Contrast Table/Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Card Inaction / Trying alone */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/60 shadow-xs relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-2 h-full bg-rose-400" />
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2 bg-rose-50 text-rose-500 rounded-xl">
                <AlertCircle className="w-6 h-6" />
              </span>
              <h3 className="font-bold text-lg text-slate-800 font-poppins">Tentar sozinho ou adiar</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-rose-400 text-sm shrink-0 mt-0.5">✕</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong>Brigas constantes na mesa:</strong> Insistir para comer legumes gera estresse diário e trauma alimentar.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-rose-400 text-sm shrink-0 mt-0.5">✕</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong>Sedentarismo e Telas:</strong> Frustração ao tentar afastar as crianças dos jogos sem oferecer uma alternativa que elas adorem.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-rose-400 text-sm shrink-0 mt-0.5">✕</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong>Insegurança ao abordar o peso:</strong> Risco de usar palavras incorretas que magoam e geram vergonha corporal no futuro.
                </p>
              </li>
            </ul>
          </div>

          {/* Card Action / Guidance */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-teal-500/30 shadow-md shadow-teal-500/5 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-2 h-full bg-teal-500" />
            <div className="flex items-center gap-3 mb-6">
              <span className="p-2 bg-teal-50 text-teal-600 rounded-xl">
                <CheckCircle2 className="w-6 h-6" />
              </span>
              <h3 className="font-bold text-lg text-slate-800 font-poppins">Seguir este Guia Estruturado</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-teal-600 font-bold text-sm shrink-0 mt-0.5">✓</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong>Refeições Pacíficas:</strong> Substituições inteligentes, lanches que as crianças adoram e receitas em família sem coerção.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-teal-600 font-bold text-sm shrink-0 mt-0.5">✓</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong>Movimento Divertido:</strong> Menos telas naturalmente ao introduzir brincadeiras fáceis e dinâmicas que as crianças preferem.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-teal-600 font-bold text-sm shrink-0 mt-0.5">✓</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong>Autoestima Blindada:</strong> Um roteiro claro sobre como dialogar de forma construtiva e amar o próprio corpo.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* 3 Pillars / Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CONTRAST_REASONS.map((reason, index) => {
            // Pick a matching icon based on index
            const icons = [
              <Heart className="w-6 h-6 text-teal-600" />,
              <ShieldCheck className="w-6 h-6 text-teal-600" />,
              <TrendingUp className="w-6 h-6 text-teal-600" />
            ];

            return (
              <div key={index} className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-2xs hover:shadow-xs transition-shadow space-y-4">
                <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center">
                  {icons[index]}
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-sm sm:text-base text-slate-800 font-poppins">{reason.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{reason.description}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
