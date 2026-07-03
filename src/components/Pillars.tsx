/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { PILLARS_DATA } from "../data";
import { Check, ChevronRight, ChevronDown, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Pillars() {
  const [activePillar, setActivePillar] = useState<number | null>(1);

  const togglePillar = (id: number) => {
    setActivePillar(activePillar === id ? null : id);
  };

  return (
    <section className="py-20 bg-white" id="pillars-section">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full uppercase tracking-wider">
            O Conteúdo do Método
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight font-poppins">
            O que você vai receber e aprender
          </h2>
          <p className="text-neutral-500 text-sm sm:text-base leading-relaxed">
            O método é dividido em 4 grandes pilares fundamentais, planejados para trazer resultados duradouros e resgatar o prazer de comer de forma saudável em família.
          </p>
        </div>

        {/* Pillars layouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: List/Accordion */}
          <div className="lg:col-span-7 space-y-4">
            {PILLARS_DATA.map((pillar) => {
              const isOpen = activePillar === pillar.id;
              return (
                <div
                  key={pillar.id}
                  className={`border rounded-2xl transition-all overflow-hidden ${
                    isOpen
                      ? "border-teal-500 bg-teal-50/10 shadow-xs"
                      : "border-neutral-100 hover:border-neutral-200 bg-neutral-50/40"
                  }`}
                >
                  <button
                    onClick={() => togglePillar(pillar.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer focus:outline-hidden"
                  >
                    <div className="space-y-1">
                      <span className="text-teal-600 font-bold text-xs uppercase tracking-wider">
                        Pilar {pillar.id}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-800 leading-snug">
                        {pillar.title.replace(`Pilar ${pillar.id}: `, "")}
                      </h3>
                    </div>
                    <span className={`p-1.5 rounded-full shrink-0 ${isOpen ? "bg-teal-100 text-teal-700" : "bg-neutral-100 text-neutral-400"}`}>
                      {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-dashed border-neutral-100 space-y-4">
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {pillar.description}
                          </p>
                          <div className="space-y-2">
                            <span className="text-3xs uppercase font-bold text-teal-700 tracking-wider block">
                              Principais tópicos cobertos:
                            </span>
                            <ul className="space-y-2">
                              {pillar.benefits.map((benefit, i) => (
                                <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                                  <span className="p-0.5 bg-teal-50 text-teal-600 rounded-md shrink-0 mt-0.5">
                                    <Check className="w-3.5 h-3.5" />
                                  </span>
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Column: Dynamic Preview Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-8 bg-neutral-50/50 rounded-3xl p-6 sm:p-8 border border-neutral-100/80 space-y-6">
            <div className="flex items-center gap-2">
              <span className="p-1 bg-amber-50 text-amber-600 rounded-lg">
                <Sparkles className="w-4 h-4" />
              </span>
              <h4 className="font-bold text-sm sm:text-base text-slate-800">
                Rotina Prática & Transformadora
              </h4>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Diferente de livretos técnicos de nutrição ou artigos densos da internet, este guia foi desenvolvido por quem entende as lutas reais do dia a dia dos pais. Ele traduz a ciência em ações simples e divertidas.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  1
                </span>
                <div>
                  <h5 className="font-bold text-xs text-slate-800">Leitura Rápida e Direta</h5>
                  <p className="text-2xs text-neutral-500 leading-normal">
                    Linguagem fluida para pais ocupados poderem ler no celular durante intervalos.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  2
                </span>
                <div>
                  <h5 className="font-bold text-xs text-slate-800">Fichas de Ação Rápidas</h5>
                  <p className="text-2xs text-neutral-500 leading-normal">
                    Passos acionáveis para colar na geladeira e colocar as crianças no ritmo de forma suave.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  3
                </span>
                <div>
                  <h5 className="font-bold text-xs text-slate-800">Foco Multidisciplinar</h5>
                  <p className="text-2xs text-neutral-500 leading-normal">
                    Trabalha alimentação, sono, comportamento, atividade e autoestima em sintonia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
