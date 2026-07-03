/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ShieldCheck, Sparkles, CreditCard, Landmark, Clock, ArrowRight, HelpCircle } from "lucide-react";

export default function Offer() {
  const [installmentCount, setInstallmentCount] = useState(12);

  const basePrice = 97.00;
  // Fictional realistic slight interest for installments
  const getInstallmentValue = (count: number) => {
    if (count === 1) return basePrice;
    if (count === 6) return 17.50; // R$ 105.00 total
    if (count === 12) return 9.68; // R$ 116.16 total
    return basePrice / count;
  };

  const monthlyValue = getInstallmentValue(installmentCount);
  const dailyEquivalent = (monthlyValue * (installmentCount === 1 ? 1/30 : 1)).toFixed(2);

  return (
    <section className="py-20 bg-radial from-neutral-50 via-teal-50/20 to-neutral-50/50 border-t border-b border-neutral-100" id="offer-section">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full uppercase tracking-wider">
            Oferta Especial por Tempo Limitado
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight font-poppins">
            Um investimento na saúde e no futuro do seu filho
          </h2>
          <p className="text-neutral-500 text-sm">
            Adquira o método completo hoje mesmo por um valor extremamente acessível.
          </p>
        </div>

        {/* Pricing Anchor Card */}
        <div className="bg-white rounded-3xl border border-teal-500/30 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {/* Left Column: Offer details */}
          <div className="p-8 sm:p-10 md:col-span-7 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-3xs uppercase font-extrabold tracking-widest text-teal-600 bg-teal-50 px-2.5 py-1 rounded-md inline-block">
                Tudo o que está incluído:
              </span>
              <ul className="space-y-3">
                <li className="flex items-center justify-between text-xs sm:text-sm text-slate-700 border-b border-neutral-100 pb-2">
                  <span>📘 Guia Completo Crescer Saudável</span>
                  <span className="font-semibold text-teal-600">Incluso</span>
                </li>
                <li className="flex items-center justify-between text-xs sm:text-sm text-slate-700 border-b border-neutral-100 pb-2">
                  <span>🍏 Plano Prático de Transição Alimentar</span>
                  <span className="font-semibold text-teal-600">Incluso</span>
                </li>
                <li className="flex items-center justify-between text-xs sm:text-sm text-slate-700 border-b border-neutral-100 pb-2">
                  <span>🏃 Cronograma de Rotinas de Exercícios e Brincadeiras</span>
                  <span className="font-semibold text-teal-600">Incluso</span>
                </li>
                <li className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-800 pt-1">
                  <span>Valor de Lançamento:</span>
                  <span className="text-slate-800 font-bold">R$ 97,00</span>
                </li>
              </ul>
            </div>

            <div className="p-4 bg-teal-50/30 rounded-2xl border border-teal-100/50 space-y-1.5">
              <h4 className="text-xs font-bold text-teal-800 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Acesso Vitalício & Imediato
              </h4>
              <p className="text-3xs sm:text-2xs text-neutral-600 leading-relaxed">
                Você compra uma vez e pode reler e baixar em qualquer aparelho para sempre, além de receber atualizações futuras sem pagar nenhum centavo a mais.
              </p>
            </div>
          </div>

          {/* Right Column: CTA & Pricing numbers */}
          <div className="bg-slate-900 text-white p-8 sm:p-10 md:col-span-5 flex flex-col justify-between text-center relative overflow-hidden">
            {/* Background glowing circle */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-teal-500/20 rounded-full filter blur-xl" />

            <div className="space-y-6 relative z-10">
              <span className="text-2xs uppercase tracking-widest text-teal-400 font-extrabold flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Preço Especial
              </span>

              {/* Installment Options Interactive Trigger */}
              <div className="space-y-1">
                <p className="text-3xs text-neutral-400 uppercase tracking-wider">Apenas</p>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-2xl font-bold text-teal-400">12x de</span>
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">R$ 9,68</span>
                </div>
                <p className="text-3xs text-neutral-400 mt-1">ou R$ 97,00 à vista via PIX</p>
              </div>

              {/* Installment selector */}
              <div className="bg-white/5 p-2 rounded-xl border border-white/10 space-y-2">
                <p className="text-3xs text-neutral-300 font-medium">Ver outras opções de parcelamento:</p>
                <div className="grid grid-cols-3 gap-1">
                  {[1, 6, 12].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setInstallmentCount(num)}
                      className={`py-1.5 rounded-lg text-3xs font-bold transition-all ${
                        installmentCount === num
                          ? "bg-teal-500 text-white"
                          : "bg-white/5 hover:bg-white/10 text-neutral-300"
                      }`}
                    >
                      {num}x {num === 1 ? "à vista" : ""}
                    </button>
                  ))}
                </div>
                <p className="text-3xs text-neutral-400 pt-1">
                  {installmentCount === 1 ? (
                    <span>Preço total: <strong>R$ 97,00</strong></span>
                  ) : (
                    <span>Equivale a apenas <strong>R$ {dailyEquivalent} por dia</strong>!</span>
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-6 relative z-10">
              <a
                href="https://pay.kiwify.com.br/Mqs04N9"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold rounded-2xl text-sm sm:text-base transition-all shadow-md shadow-teal-500/10 hover:shadow-teal-500/25 active:scale-98 flex items-center justify-center gap-2 cursor-pointer group"
                id="offer-cta-btn"
              >
                Quero Garantir Meu Acesso
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="flex justify-center items-center gap-3 text-3xs text-neutral-400">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                  Compra 100% Segura
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Security badges & terms below card */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 px-4 text-3xs text-neutral-400 font-medium">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Landmark className="w-3.5 h-3.5" />
              Liberação Imediata via PIX
            </span>
            <span className="flex items-center gap-1">
              <CreditCard className="w-3.5 h-3.5" />
              Até 12x no Cartão
            </span>
          </div>
          <p className="text-center sm:text-right">
            🔒 Checkout processado com segurança de nível bancário.
          </p>
        </div>

      </div>
    </section>
  );
}
