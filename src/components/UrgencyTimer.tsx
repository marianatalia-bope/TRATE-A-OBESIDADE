/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Timer, Flame } from "lucide-react";

export default function UrgencyTimer() {
  const [timeLeft, setTimeLeft] = useState(15 * 60 + 45); // 15 minutes and 45 seconds initial

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 15 * 60; // reset to 15m to ensure it never looks "broken" to new users
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="bg-slate-900 text-white py-2.5 px-4 text-center border-b border-amber-500/20 sticky top-0 z-40 shadow-md" id="urgency-top-banner">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-2xs sm:text-xs">
        <div className="flex items-center gap-1.5 font-medium text-amber-400">
          <Flame className="w-4 h-4 animate-pulse fill-amber-500" />
          <span className="uppercase tracking-wider font-bold">Oferta Especial de Lançamento:</span>
        </div>
        <p className="text-neutral-300">
          Adquira o guia com desconto especial de <strong>Lançamento Limitado!</strong>
        </p>
        <div className="flex items-center gap-1.5 bg-amber-500 text-slate-950 font-bold px-2.5 py-0.5 rounded-md shadow-inner">
          <Timer className="w-3.5 h-3.5" />
          <span className="font-mono">{formatTime(timeLeft)}</span>
        </div>
      </div>
    </div>
  );
}
