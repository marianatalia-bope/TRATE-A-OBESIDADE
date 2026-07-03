/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { QUIZ_QUESTIONS } from "../data";
import { Sparkles, ArrowRight, RotateCcw, AlertTriangle, Heart, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleSelectOption = (score: number) => {
    const updatedAnswers = [...answers, score];
    setAnswers(updatedAnswers);

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  const totalScore = answers.reduce((sum, current) => sum + current, 0);
  const maxScore = QUIZ_QUESTIONS.length * 3;
  const percentage = Math.round((totalScore / maxScore) * 100);

  // Result messages based on percentage score
  const getResultFeedback = () => {
    if (percentage >= 80) {
      return {
        title: "Excelente base de hábitos!",
        color: "text-emerald-600 bg-emerald-50 border-emerald-100",
        icon: <Heart className="w-8 h-8 text-emerald-600" />,
        text: "Vocês estão no caminho certo! Seus hábitos familiares mostram preocupação e respeito ao desenvolvimento ativo. O nosso Guia servirá para aprimorar ainda mais essa rotina, trazendo receitas extras de lanches práticos e estratégias avançadas para manter seu filho confiante e ativo conforme cresce.",
        highlightChapter: "Capítulo 4: Fortalecendo a Autoestima e Blindando contra o Bullying."
      };
    } else if (percentage >= 50) {
      return {
        title: "Atenção: Hábitos em transição ou oscilantes",
        color: "text-amber-600 bg-amber-50 border-amber-100",
        icon: <Sparkles className="w-8 h-8 text-amber-600" />,
        text: "Vocês possuem uma boa intenção e algumas práticas saudáveis, mas o cotidiano corrido ou a resistência da criança têm gerado impasses (como excesso de telas ou dificuldades alimentares). Nosso Guia oferece um método passo a passo para descomplicar esse processo, removendo as brigas de mesa e trazendo leveza.",
        highlightChapter: "Pilar 2 (Alimentação Sem Brigas) & Pilar 3 (Movimento Divertido longe de Telas)."
      };
    } else {
      return {
        title: "Sinal de Alerta: É hora de agir com carinho e suporte",
        color: "text-rose-600 bg-rose-50 border-rose-100",
        icon: <AlertTriangle className="w-8 h-8 text-rose-600" />,
        text: "Sua rotina familiar pode estar em um momento delicado, marcado por cansaço, brigas constantes nas refeições ou sedentarismo crônico. Mas saiba: isso NÃO é sua culpa. Com as ferramentas e orientações corretas, é totalmente possível mudar esse cenário em família, de forma gradual e sem qualquer sofrimento.",
        highlightChapter: "Guia Completo: Do diagnóstico inicial à mudança pacífica na mesa."
      };
    }
  };

  const feedback = getResultFeedback();

  return (
    <section className="py-16 bg-neutral-50 border-y border-neutral-100" id="habits-quiz">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          Quiz de Autoavaliação Gratuito
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight mb-3 font-poppins">
          Como estão os hábitos de saúde em sua casa?
        </h2>
        <p className="text-neutral-500 text-sm max-w-lg mx-auto mb-10">
          Responda a 4 perguntas rápidas e receba uma recomendação empática e focada na rotina da sua família.
        </p>

        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-neutral-100 text-left relative overflow-hidden">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Progress bar */}
                <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-teal-600 h-full transition-all duration-300"
                    style={{ width: `${((currentQuestion) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-xs font-semibold text-neutral-400">
                  <span>PERGUNTA {currentQuestion + 1} DE {QUIZ_QUESTIONS.length}</span>
                  <span>{Math.round((currentQuestion / QUIZ_QUESTIONS.length) * 100)}% CONCLUÍDO</span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-800 leading-snug">
                  {QUIZ_QUESTIONS[currentQuestion].question}
                </h3>

                <div className="space-y-3">
                  {QUIZ_QUESTIONS[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleSelectOption(option.score)}
                      className="w-full text-left p-4 rounded-2xl border border-neutral-200 hover:border-teal-500 hover:bg-teal-50/10 text-sm font-medium text-slate-700 hover:text-slate-800 transition-all cursor-pointer group active:scale-99"
                    >
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-neutral-300 group-hover:border-teal-500 group-hover:bg-teal-600 group-hover:text-white text-xs font-semibold mr-3 transition-colors">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option.text}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-center sm:items-start gap-4 ${feedback.color}`}>
                  <div className="p-3 bg-white rounded-xl shadow-xs shrink-0">
                    {feedback.icon}
                  </div>
                  <div className="space-y-1.5 text-center sm:text-left">
                    <h4 className="font-bold text-base sm:text-lg">{feedback.title}</h4>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                      {feedback.text}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-100 flex items-center gap-3">
                  <span className="p-2 bg-teal-100 text-teal-800 rounded-lg shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-3xs uppercase font-bold text-teal-700 tracking-wider">Leitura recomendada prioritária</span>
                    <p className="text-xs font-semibold text-slate-800">{feedback.highlightChapter}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href="https://pay.kiwify.com.br/Mqs04N9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-4 px-6 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-bold text-sm transition-all shadow-md hover:shadow-teal-600/10 active:scale-98 flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    Obter Meu Acesso ao Guia Completo
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <button
                    onClick={handleReset}
                    className="py-4 px-5 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 rounded-2xl font-semibold text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Refazer Teste
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
