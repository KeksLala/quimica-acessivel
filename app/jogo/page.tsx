import type { Metadata } from "next";
import Link from "next/link";
import Cabecalho from "../components/Cabecalho";
import FormaPrefixo from "../components/FormaPrefixo";
import { CLASSES_PREFIXO, PREFIXOS } from "../lib/prefixos";

export const metadata: Metadata = {
  title: "Etapas",
};

// Etapas do protótipo: por enquanto só a introdução de cada uma
const ETAPAS: { titulo: string; intro: string; fase?: string }[] = [
  {
    titulo: "Introdução aos hidrocarbonetos e alcanos",
    intro:
      "Neste módulo, serão apresentados os conceitos iniciais sobre hidrocarbonetos, suas características e composição. O estudante conhecerá os alcanos, suas estruturas e as regras básicas utilizadas em sua nomenclatura.",
  },
  {
    titulo: "Cadeias carbônicas e ramificações",
    intro:
      "Neste módulo, serão trabalhadas as diferentes organizações das cadeias carbônicas, abordando suas classificações e características. Também serão exploradas as ramificações, sua identificação e localização nas estruturas orgânicas.",
  },
  {
    titulo: "Alcenos e alcinos",
    intro:
      "Neste módulo, serão estudados os hidrocarbonetos que apresentam ligações duplas e triplas entre átomos de carbono. O estudante aprenderá a identificar as insaturações, compreender sua localização e aplicar as regras de nomenclatura desses compostos.",
  },
  {
    titulo: "Exercícios gerais de nomenclatura",
    fase: "/jogo/fase-a",
    intro:
      "Neste módulo, serão reunidos exercícios para revisar e colocar em prática os conhecimentos adquiridos nas etapas anteriores. As atividades envolverão a identificação de estruturas moleculares e a construção de nomenclaturas.",
  },
];

export default function Jogo() {
  return (
    <>
    <Cabecalho />
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-14 px-4 py-10 sm:px-6">
      {/* Abertura */}
      <section aria-labelledby="titulo-inicio" className="cartao flex flex-col items-start gap-5 p-6 sm:p-10">
        <h1 id="titulo-inicio" className="text-3xl font-bold leading-tight sm:text-4xl">
          Vamos aprender!
        </h1>
        <p className="text-lg text-texto-suave">Nomenclatura de hidrocarbonetos.</p>

        <a href="#etapas" className="botao botao-primario text-lg">
          Começar a jornada
          <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" aria-hidden="true">
            <path d="M12 4v14M6 12l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </section>

      {/* Sistema de prefixos */}
      <section aria-labelledby="titulo-prefixos" className="flex flex-col gap-5">
        <div className="prosa">
          <h2 id="titulo-prefixos" className="text-2xl font-bold">
            Cada prefixo, uma forma
          </h2>
          <p className="text-texto-suave">Cada ponto é um carbono.</p>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-4">
          {PREFIXOS.map((p) => (
            <li
              key={p.id}
              className={`${CLASSES_PREFIXO[p.id]} flex flex-col items-center gap-2 rounded-cartao border-[length:var(--borda-largura)] border-borda p-4 text-center`}
            >
              <FormaPrefixo carbonos={p.carbonos} className="h-20 w-20" />
              <span className="text-2xl font-bold">{p.prefixo}</span>
              <span className="font-semibold">
                {p.carbonos} {p.carbonos === 1 ? "carbono" : "carbonos"}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Etapas */}
      <section id="etapas" aria-labelledby="titulo-etapas" className="flex scroll-mt-6 flex-col gap-5">
        <h2 id="titulo-etapas" className="text-2xl font-bold">
          Etapas
        </h2>
        <p className="text-texto-suave">Toque em cada etapa para ler. O jogo está na última.</p>
        <ol className="flex flex-col gap-4">
          {ETAPAS.map((etapa, i) => (
            <li key={etapa.titulo}>
              {/* <details> abre e fecha sem JavaScript e já é acessível por teclado */}
              <details className="etapa cartao group">
                <summary className="flex min-h-[var(--alvo-min)] cursor-pointer rounded-[calc(var(--raio)-var(--borda-largura))] list-none items-center gap-4 p-5">
                  <span
                    className="flex h-[var(--alvo-min)] w-[var(--alvo-min)] shrink-0 items-center justify-center rounded-full bg-primaria text-xl font-bold text-primaria-texto"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-lg font-semibold leading-snug">
                    <span className="sr-only">Etapa {i + 1}: </span>
                    {etapa.titulo}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7 shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <div className="prosa rounded-b-[calc(var(--raio)-var(--borda-largura))] border-t-[length:var(--borda-largura)] border-borda bg-superficie-destaque px-5 py-5 sm:pl-[calc(var(--alvo-min)+2.25rem)]">
                  <p>{etapa.intro}</p>
                  {etapa.fase && (
                    <p>
                      <Link href={etapa.fase} className="botao botao-primario">
                        <svg viewBox="0 0 24 24" className="h-[1em] w-[1em]" aria-hidden="true">
                          <path d="M6 3.5v17l14-8.5z" fill="currentColor" />
                        </svg>
                        Jogar
                      </Link>
                    </p>
                  )}
                </div>
              </details>
            </li>
          ))}
        </ol>
      </section>
    </div>
    </>
  );
}
