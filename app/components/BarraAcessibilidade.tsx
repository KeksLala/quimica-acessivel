"use client";

import { useState, useSyncExternalStore } from "react";
import {
  ESCALAS,
  assinarPreferencias,
  atualizarPreferencias,
  obterPreferencias,
  obterPreferenciasServidor,
} from "../lib/preferencias";

/* Ícone de check: o estado "ligado" aparece pelo texto e pelo ícone,
   não só pela cor do botão. */
function Estado({ ligado }: { ligado: boolean }) {
  return (
    <span className="inline-flex items-center gap-1 text-[0.85em] font-bold">
      {ligado ? (
        <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" aria-hidden="true">
          <path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" aria-hidden="true">
          <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
      )}
      {ligado ? "Ligado" : "Desligado"}
    </span>
  );
}

export default function BarraAcessibilidade() {
  const prefs = useSyncExternalStore(
    assinarPreferencias,
    obterPreferencias,
    obterPreferenciasServidor,
  );

  // No celular as opções extras ficam recolhidas para não ocupar a tela
  const [aberto, setAberto] = useState(false);

  const percentual = Math.round(ESCALAS[prefs.escala] * 100);
  const podeDiminuir = prefs.escala > 0;
  const podeAumentar = prefs.escala < ESCALAS.length - 1;

  function alternarVibracao() {
    const ligar = !prefs.vibracao;
    atualizarPreferencias({ vibracao: ligar });
    // pequena vibração de demonstração ao ligar (se o aparelho suportar)
    if (ligar && typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(80);
    }
  }

  return (
    <section
      aria-label="Opções de acessibilidade"
      className="border-b-[length:var(--borda-largura)] border-borda bg-superficie"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          className="botao"
          aria-pressed={prefs.baixaVisao}
          onClick={() => atualizarPreferencias({ baixaVisao: !prefs.baixaVisao })}
        >
          <svg viewBox="0 0 24 24" className="h-[1.3em] w-[1.3em]" aria-hidden="true">
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <circle cx="12" cy="12" r="3.2" fill="currentColor" />
          </svg>
          Modo baixa visão
          <Estado ligado={prefs.baixaVisao} />
        </button>

        <button
          type="button"
          className="botao lg:hidden"
          aria-expanded={aberto}
          aria-controls="mais-opcoes"
          onClick={() => setAberto(!aberto)}
        >
          <svg viewBox="0 0 24 24" className="h-[1.3em] w-[1.3em]" aria-hidden="true">
            <path d="M4 7h10M18 7h2M4 17h2M10 17h10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="16" cy="7" r="2.4" fill="none" stroke="currentColor" strokeWidth="2.4" />
            <circle cx="8" cy="17" r="2.4" fill="none" stroke="currentColor" strokeWidth="2.4" />
          </svg>
          Mais opções
          <svg
            viewBox="0 0 24 24"
            className={`h-[1em] w-[1em] transition-transform ${aberto ? "rotate-180" : ""}`}
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div
          id="mais-opcoes"
          className={`${aberto ? "flex" : "hidden"} w-full flex-wrap items-center gap-3 lg:flex lg:w-auto`}
        >
        <div role="group" aria-label="Tamanho do texto" className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="botao"
            onClick={() => atualizarPreferencias({ escala: prefs.escala - 1 })}
            disabled={!podeDiminuir}
            aria-label="Diminuir texto"
          >
            <span aria-hidden="true">A−</span>
          </button>
          <output aria-live="polite" className="min-w-[4ch] text-center font-bold">
            <span className="sr-only">Tamanho do texto: </span>
            {percentual}%
          </output>
          <button
            type="button"
            className="botao"
            onClick={() => atualizarPreferencias({ escala: prefs.escala + 1 })}
            disabled={!podeAumentar}
            aria-label="Aumentar texto"
          >
            <span aria-hidden="true" className="text-[1.2em]">A+</span>
          </button>
        </div>

        <button
          type="button"
          className="botao"
          aria-pressed={prefs.espacamentoAmplo}
          onClick={() => atualizarPreferencias({ espacamentoAmplo: !prefs.espacamentoAmplo })}
        >
          <svg viewBox="0 0 24 24" className="h-[1.3em] w-[1.3em]" aria-hidden="true">
            <path d="M4 5h16M4 12h16M4 19h16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
          Espaçamento
          <Estado ligado={prefs.espacamentoAmplo} />
        </button>

        <button
          type="button"
          className="botao"
          aria-pressed={prefs.vibracao}
          onClick={alternarVibracao}
        >
          <svg viewBox="0 0 24 24" className="h-[1.3em] w-[1.3em]" aria-hidden="true">
            <rect x="7" y="3" width="10" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="M3 8v8M21 8v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          Vibração
          <Estado ligado={prefs.vibracao} />
        </button>
        </div>
      </div>
    </section>
  );
}
