/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldAlert, Heart, HelpCircle, FileText } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-12 border-t border-slate-900" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 space-y-12">
        
        {/* Core footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-teal-600 text-white rounded-xl shadow-xs font-bold text-xs tracking-tight font-poppins">
                CS
              </span>
              <span className="font-bold text-white tracking-tight text-sm font-poppins">
                Crescer Saudável
              </span>
            </div>
            <p className="text-3xs sm:text-2xs text-slate-400 leading-relaxed max-w-sm">
              Nossa missão é acolher as famílias modernas preocupadas com a saúde de seus filhos, entregando roteiros práticos, leves e livres de julgamento ou culpa.
            </p>
          </div>

          {/* Links Col */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400 font-poppins">
              Documentos Legais
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Simulação: Exibindo Política de Privacidade do Crescer Saudável.");
                  }}
                  className="text-3xs sm:text-2xs text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Simulação: Exibindo Termos de Uso do Crescer Saudável.");
                  }}
                  className="text-3xs sm:text-2xs text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Termos de Uso
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Support Col */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400 font-poppins">
              Atendimento ao Cliente
            </h4>
            <p className="text-3xs sm:text-2xs text-slate-400 leading-relaxed">
              Dúvidas ou ajuda com seu acesso imediato? Escreva para nós:
            </p>
            <p className="font-mono text-3xs sm:text-2xs text-teal-300">
              suporte@crescersaudavel.com.br
            </p>
            <p className="text-4xs text-slate-500 leading-tight">
              Resposta ágil em até 24 horas úteis.
            </p>
          </div>

        </div>

        {/* LEGAL DISCLAIMER - CLEAR & VISIBLE */}
        <div className="p-5 bg-slate-900 rounded-2xl border border-slate-800 space-y-2 max-w-5xl mx-auto">
          <p className="text-3xs font-extrabold text-amber-500 uppercase tracking-widest flex items-center gap-1.5 justify-center md:justify-start">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            Aviso Legal Importante:
          </p>
          <p className="text-4xs sm:text-3xs text-slate-400 leading-relaxed text-justify">
            Este produto digital é um guia educativo de apoio voltado a hábitos saudáveis e bem-estar em família. As orientações, dinâmicas de brincadeiras e sugestões alimentares contidas no material têm fins puramente informativos e NÃO substituem, sob nenhuma circunstância, a avaliação profissional individualizada, diagnóstico médico, consultas ou acompanhamentos de pediatras, nutricionistas infantis, psicólogos ou outros especialistas da saúde. Sempre consulte o médico ou especialista do seu filho antes de realizar qualquer alteração drástica na alimentação ou atividade física dele.
          </p>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-4xs text-slate-500">
          <p>© {currentYear} Crescer Saudável Digital Ltda. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1">
            Feito com carinho para o futuro das nossas crianças
            <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
          </p>
        </div>

      </div>
    </footer>
  );
}
