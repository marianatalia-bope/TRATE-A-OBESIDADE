/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, CalendarRange, Award } from "lucide-react";

export default function Guarantee() {
  return (
    <section className="py-16 bg-white" id="guarantee-section">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Bordered Box showing Guarantee Seal */}
        <div className="bg-neutral-50/50 rounded-3xl p-8 sm:p-10 border border-neutral-100 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          
          {/* Subtle glowing badge */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full filter blur-xl" />

          {/* Golden/Teal Seal icon */}
          <div className="shrink-0 w-24 h-24 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center border border-teal-100 shadow-xs relative">
            <Award className="w-12 h-12" />
            <span className="absolute -bottom-1 bg-teal-600 text-white font-extrabold text-4xs uppercase py-0.5 px-2.5 rounded-full tracking-wider shadow-2xs">
              7 Dias
            </span>
          </div>

          {/* Copy description */}
          <div className="space-y-3.5 text-center md:text-left">
            <h3 className="text-xl font-bold text-slate-800 tracking-tight font-poppins">
              Garantia Incondicional de 7 Dias
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Queremos que você tome essa decisão com total tranquilidade. Leia o guia principal, experimente as receitas de lanches saudáveis e teste as brincadeiras ativas com seu filho por uma semana completa. Se você achar que o método não serve para a sua família, basta nos enviar um e-mail. Nós devolveremos 100% do seu dinheiro, sem burocracia ou questionamentos. O risco é todo nosso!
            </p>
            <div className="flex justify-center md:justify-start items-center gap-4 text-3xs font-semibold text-neutral-400 pt-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                Apoio ao Consumidor Garantido
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <CalendarRange className="w-3.5 h-3.5 text-teal-600" />
                Devolução sem Complicação
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
