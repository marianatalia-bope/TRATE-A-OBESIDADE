/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ArrowRight, ShoppingCart, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FloatingFooter() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating footer after scrolling down 400px
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 25 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-neutral-200/80 shadow-2xl py-3 px-4 sm:px-6"
          id="floating-checkout-footer"
        >
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6">
            
            {/* Offer / Pricing Details */}
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="hidden xs:flex p-2 bg-teal-50 text-teal-600 rounded-xl">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-3xs text-neutral-400 font-medium uppercase tracking-wider leading-none mb-1">
                  Acesso Vitalício Completo
                </p>
                <div className="flex items-baseline justify-center sm:justify-start gap-1.5">
                  <span className="text-xs text-neutral-500 line-through">R$ 197,00</span>
                  <span className="text-lg font-extrabold text-slate-800">12x de R$ 9,68</span>
                  <span className="text-3xs text-neutral-400 font-normal">ou R$ 97 à vista</span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="https://pay.kiwify.com.br/Mqs04N9"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto py-3 px-8 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs sm:text-sm transition-all shadow-lg shadow-teal-600/10 active:scale-98 flex items-center justify-center gap-2 group cursor-pointer shrink-0"
              id="floating-footer-cta"
            >
              <ShoppingCart className="w-4 h-4 shrink-0" />
              <span>Garantir Guia Crescer Saudável</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
            </a>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
