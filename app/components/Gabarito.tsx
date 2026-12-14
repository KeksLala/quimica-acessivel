"use client";

import { useRef } from "react";
import { CLASSES_PREFIXO, PREFIXOS } from "../lib/prefixos";
import FormaPrefixo from "./FormaPrefixo";
import NomeColorido from "./NomeColorido";

/*
 * Gabarito de cores e prefixos, aberto pelo botão durante o jogo.
 * Usa <dialog>: fecha com Esc, com o botão ✕ ou tocando fora, e prende o
 * foco do teclado enquanto está aberto.
 */
export default function Gabarito() {
  const dialogo = useRef<HTMLDialogElement>(null);

  const abrir = () => dialogo.current?.showModal();
  const fechar = () => dialogo.current?.close();

  return (
    <>
      <button type="button" className="botao" aria-haspopup="dialog" onClick={abrir}>
        <svg viewBox="0 0 24 24" className="h-[1.3em] w-[1.3em]" aria-hidden="true">
          <circle cx="7" cy="8" r="3.5" fill="var(--met)" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17" cy="8" r="3.5" fill="var(--but)" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="17" r="3.5" fill="var(--prop)" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        Gabarito
      </button>

      <dialog
        ref={dialogo}
        aria-labelledby="titulo-gabarito"
        className="gaveta"
        // toque no fundo escurecido fecha
        onClick={(e) => {
          if (e.target === dialogo.current) fechar();
        }}
      >
        <div className="flex min-h-full flex-col gap-5 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 id="titulo-gabarito" className="text-2xl font-bold">
              Gabarito
            </h2>
            <button type="button" className="botao" onClick={fechar} aria-label="Fechar gabarito">
              <svg viewBox="0 0 24 24" className="h-[1.2em] w-[1.2em]" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <ul className="flex flex-col gap-3">
            {PREFIXOS.map((p) => (
              <li
                key={p.id}
                className={`${CLASSES_PREFIXO[p.id]} flex items-center gap-4 rounded-cartao border-[length:var(--borda-largura)] border-borda px-4 py-3`}
              >
                <FormaPrefixo carbonos={p.carbonos} className="h-12 w-12 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xl font-bold">{p.prefixo.replace("-", "").toUpperCase()}</p>
                  <p className="font-semibold">
                    {p.carbonos} {p.carbonos === 1 ? "carbono" : "carbonos"} · {p.exemplo}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="prosa rounded-cartao border-[length:var(--borda-largura)] border-borda bg-superficie-destaque p-4">
            <p>
              <strong>ANO</strong>: só ligações simples.
            </p>
            <p>
              <strong>IL</strong>: ramificação, fora da fila. <NomeColorido nome="metil" /> = 1 carbono.
            </p>
            <p>
              <strong>2-</strong>: a ramificação está no carbono 2 da fila.
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
