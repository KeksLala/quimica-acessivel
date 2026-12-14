"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Fase } from "../fases/fases";
import { agendaDoAcerto, vibrarAcerto, vibrarErro, vibrarFaseConcluida } from "../lib/feedback";
import { CLASSES_PREFIXO, gruposDoNome } from "../lib/prefixos";
import EstruturaMolecular from "./EstruturaMolecular";
import Gabarito from "./Gabarito";
import NomeColorido from "./NomeColorido";

/*
 * Um ciclo de uma fase "da estrutura para o nome".
 * Sem cronômetro e sem guardar dados: ao final mostra o resultado do ciclo
 * e permite jogar de novo.
 *
 * Retorno de cada resposta por três canais ao mesmo tempo:
 *   tela (cor + animação), ícone (✓ / ✗) e vibração.
 */

type Resultado = "primeira" | "depois";

function IconeCerto({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke="var(--superficie)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconeErrado({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path d="M8 8l8 8M16 8l-8 8" fill="none" stroke="var(--superficie)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function IconeSeta() {
  return (
    <svg viewBox="0 0 24 24" className="h-[1em] w-[1em]" aria-hidden="true">
      <path d="M6 3.5v17l14-8.5z" fill="currentColor" />
    </svg>
  );
}

export default function JogoFase({ fase }: { fase: Fase }) {
  const [indice, setIndice] = useState(0);
  const [erradas, setErradas] = useState<string[]>([]);
  const [acertou, setAcertou] = useState(false);
  const [acesos, setAcesos] = useState(0);
  const [resultados, setResultados] = useState<Resultado[]>([]);
  const [fim, setFim] = useState(false);

  const perguntaRef = useRef<HTMLHeadingElement>(null);
  const estruturaRef = useRef<HTMLElement>(null);
  const proximaRef = useRef<HTMLButtonElement>(null);
  const fimRef = useRef<HTMLHeadingElement>(null);

  const total = fase.exercicios.length;
  const exercicio = fase.exercicios[indice];
  const ultimo = indice + 1 >= total;

  // Acerto: as bolinhas acendem uma a uma, no mesmo ritmo dos pulsos de
  // vibração (um grupo por prefixo, na ordem do nome)
  const correta = exercicio.correta;
  useEffect(() => {
    if (!acertou) return;
    // mostra a estrutura no alto da tela para ver as bolinhas acendendo
    // (a mensagem de acerto fica presa embaixo)
    const semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    estruturaRef.current?.scrollIntoView({ block: "start", behavior: semAnimacao ? "auto" : "smooth" });
    proximaRef.current?.focus({ preventScroll: true });
    const grupos = gruposDoNome(correta).map((g) => g.carbonos);
    const timers = agendaDoAcerto(grupos).inicios.map((t, k) =>
      setTimeout(() => setAcesos(k + 1), t),
    );
    return () => timers.forEach(clearTimeout);
  }, [acertou, correta]);

  // Novo exercício: leva o foco para a pergunta (teclado e leitor de tela)
  useEffect(() => {
    if (indice > 0) perguntaRef.current?.focus();
  }, [indice]);

  useEffect(() => {
    if (fim) fimRef.current?.focus();
  }, [fim]);

  function responder(opcao: string) {
    if (acertou || erradas.includes(opcao)) return;
    if (opcao === exercicio.correta) {
      setAcertou(true);
      setResultados((r) => [...r, erradas.length === 0 ? "primeira" : "depois"]);
      vibrarAcerto(gruposDoNome(opcao).map((g) => g.carbonos));
    } else {
      setErradas((e) => [...e, opcao]);
      vibrarErro();
    }
  }

  function proxima() {
    if (ultimo) {
      setFim(true);
      vibrarFaseConcluida();
      return;
    }
    setIndice((i) => i + 1);
    setErradas([]);
    setAcertou(false);
    setAcesos(0);
  }

  function reiniciar() {
    setIndice(0);
    setErradas([]);
    setAcertou(false);
    setAcesos(0);
    setResultados([]);
    setFim(false);
  }

  /* ---------- tela de resultado do ciclo ---------- */
  if (fim) {
    const deprimeira = resultados.filter((r) => r === "primeira").length;
    return (
      <section aria-labelledby="titulo-fim" className="cartao anim-saltar flex flex-col items-center gap-6 p-6 text-center sm:p-10">
        <svg viewBox="0 0 64 64" className="h-24 w-24" aria-hidden="true">
          <path
            d="M32 4l8.2 17.6 19.3 2.3-14.2 13.2 3.8 19L32 46.5 14.9 56.1l3.8-19L4.5 23.9l19.3-2.3z"
            fill="var(--but)"
            stroke="var(--texto)"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
        <h2 id="titulo-fim" ref={fimRef} tabIndex={-1} className="text-3xl font-bold">
          Fase concluída!
        </h2>
        <p className="text-xl">
          <strong>
            {deprimeira} de {total}
          </strong>{" "}
          de primeira.
        </p>
        <ol className="flex flex-wrap justify-center gap-3" aria-label="Resultado de cada exercício">
          {resultados.map((r, i) => (
            <li
              key={i}
              className={`flex h-14 w-14 items-center justify-center rounded-full border-[length:var(--borda-largura)] border-borda text-xl font-bold ${
                r === "primeira" ? "bg-acerto text-acerto-texto" : "bg-superficie-destaque text-texto"
              }`}
            >
              {r === "primeira" ? (
                <IconeCerto className="h-8 w-8" />
              ) : (
                <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
                  <path d="M19 12a7 7 0 1 1-2.1-5M19 4v4h-4" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <span className="sr-only">
                Exercício {i + 1}: {r === "primeira" ? "acertou de primeira" : "acertou depois de tentar de novo"}
              </span>
            </li>
          ))}
        </ol>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <button type="button" className="botao botao-primario text-lg" onClick={reiniciar}>
            <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" aria-hidden="true">
              <path d="M19 12a7 7 0 1 1-2.1-5M19 4v4h-4" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Jogar de novo
          </button>
          <Link href="/jogo" className="botao text-lg">
            Voltar às etapas
          </Link>
        </div>
      </section>
    );
  }

  /* ---------- exercício ---------- */
  return (
    <div className="flex flex-col gap-5">
      {/* Progresso + gabarito */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold">
            <span className="sr-only">Exercício </span>
            {indice + 1} / {total}
          </span>
          <ol className="flex gap-2" aria-hidden="true">
            {fase.exercicios.map((ex, i) => (
              <li
                key={ex.id}
                className={`h-4 w-4 rounded-full border-[length:var(--borda-largura)] border-borda ${
                  i < indice || (i === indice && acertou) ? "bg-primaria" : i === indice ? "bg-superficie-destaque" : "bg-superficie"
                } ${i === indice ? "scale-125" : ""}`}
              />
            ))}
          </ol>
        </div>
        <Gabarito />
      </div>

      {/* Pergunta */}
      <section ref={estruturaRef} aria-labelledby="pergunta" className="cartao scroll-mt-3 flex flex-col items-center gap-4 p-5 sm:p-8">
        <p className="inline-flex items-center gap-2 self-start rounded-full border-[length:var(--borda-largura)] border-borda bg-superficie-destaque px-3 py-1 text-sm font-semibold">
          {exercicio.apoioDeCor ? (
            <>
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <circle cx="7" cy="12" r="4" fill="var(--met)" stroke="var(--texto)" strokeWidth="1.5" />
                <circle cx="17" cy="12" r="4" fill="var(--but)" stroke="var(--texto)" strokeWidth="1.5" />
              </svg>
              Use as cores
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <circle cx="5" cy="12" r="3" fill="var(--carbono-neutro)" stroke="var(--texto)" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="3" fill="var(--carbono-neutro)" stroke="var(--texto)" strokeWidth="1.5" />
                <circle cx="19" cy="12" r="3" fill="var(--carbono-neutro)" stroke="var(--texto)" strokeWidth="1.5" />
              </svg>
              Conte as bolinhas
            </>
          )}
        </p>

        <EstruturaMolecular
          estrutura={exercicio.estrutura}
          apoioDeCor={exercicio.apoioDeCor}
          acesos={acesos}
          className="h-auto max-h-56 w-full max-w-md"
        />

        <h2 id="pergunta" ref={perguntaRef} tabIndex={-1} className="flex items-center gap-3 text-2xl font-bold">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-primaria text-2xl text-primaria-texto"
          >
            ?
          </span>
          Qual o nome?
        </h2>
      </section>

      {/* Opções */}
      <ul className="grid gap-3 sm:grid-cols-2" aria-label="Opções">
        {exercicio.opcoes.map((opcao) => {
          const errada = erradas.includes(opcao);
          const certa = acertou && opcao === exercicio.correta;
          const bloqueada = acertou || errada;
          return (
            <li key={opcao}>
              <button
                type="button"
                onClick={() => responder(opcao)}
                aria-disabled={bloqueada}
                className={`botao min-h-[4.5rem] w-full justify-between rounded-cartao px-5 text-left text-lg sm:text-xl ${
                  certa ? "anim-saltar bg-acerto text-acerto-texto" : errada ? "anim-tremer bg-erro text-erro-texto" : ""
                } ${bloqueada ? "cursor-default" : ""}`}
              >
                <NomeColorido nome={opcao} />
                {certa && <IconeCerto />}
                {errada && <IconeErrado />}
                {(certa || errada) && <span className="sr-only">{certa ? "(correta)" : "(incorreta)"}</span>}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Retorno. No acerto fica preso na parte de baixo da tela (com o botão
          Próxima); no erro não, para não cobrir as opções da nova tentativa. */}
      <div className={`flex flex-col gap-3 ${acertou ? "sticky bottom-3 z-20" : ""}`}>
        <div role="status" aria-live="polite">
          {acertou ? (
            <div className="cartao anim-saltar flex flex-col gap-2 bg-acerto p-5 text-acerto-texto">
              <p className="flex items-center gap-3 text-2xl font-bold">
                <IconeCerto className="h-9 w-9" />
                Acertou!
              </p>
              <p className="text-xl">
                <NomeColorido nome={correta} />
              </p>
              {/* um grupo por prefixo: as bolinhas são os pulsos da vibração */}
              <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-lg font-semibold">
                {gruposDoNome(correta).map((g, i) => (
                  <span key={i} className="inline-flex items-center gap-2">
                    <span className={`${CLASSES_PREFIXO[g.prefixo]} rounded-md border-2 border-borda px-1.5`}>
                      {g.prefixo.toUpperCase()}
                    </span>
                    <span className="flex gap-1" aria-hidden="true">
                      {Array.from({ length: g.carbonos }, (_, k) => (
                        <span key={k} className="h-3.5 w-3.5 rounded-full border-2 border-borda bg-acerto-texto" />
                      ))}
                    </span>
                    <span className="sr-only">
                      {g.carbonos} {g.carbonos === 1 ? "carbono" : "carbonos"}
                    </span>
                  </span>
                ))}
              </p>
              {exercicio.explicacao.map((frase) => (
                <p key={frase}>{frase}</p>
              ))}
            </div>
          ) : erradas.length > 0 ? (
            <div key={erradas.length} className="cartao anim-tremer flex items-start gap-3 bg-erro p-5 text-erro-texto">
              <IconeErrado className="h-9 w-9 shrink-0" />
              <div>
                <p className="text-xl font-bold">Tente de novo.</p>
                <p>{exercicio.dica}</p>
              </div>
            </div>
          ) : null}
        </div>

        {acertou && (
          <button ref={proximaRef} type="button" onClick={proxima} className="botao botao-primario min-h-[4rem] text-xl">
            <IconeSeta />
            {ultimo ? "Ver resultado" : "Próxima"}
          </button>
        )}
      </div>
    </div>
  );
}
