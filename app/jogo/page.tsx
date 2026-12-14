import type { Metadata } from "next";
import Cabecalho from "../components/Cabecalho";
import FormaPrefixo from "../components/FormaPrefixo";
import { CLASSES_PREFIXO, PREFIXOS } from "../lib/prefixos";

export const metadata: Metadata = {
  title: "Etapas",
};

// Etapas propostas no documento base (ainda em discussão)
const ETAPAS = [
  "Introdução aos hidrocarbonetos e alcanos",
  "Cadeias carbônicas e ramificações",
  "Alcenos e alcinos",
  "Numeração das cadeias",
  "Exercícios gerais de nomenclatura",
];

export default function Jogo() {
  return (
    <>
    <Cabecalho />
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-14 px-4 py-10 sm:px-6">
      {/* Abertura */}
      <section aria-labelledby="titulo-inicio" className="cartao flex flex-col items-start gap-5 p-6 sm:p-10">
        <h1 id="titulo-inicio" className="text-2xl font-bold leading-tight sm:text-4xl">
          Nomenclatura de hidrocarbonetos
        </h1>
        <p className="max-w-2xl text-lg text-texto-suave">
          Conte os carbonos e descubra o nome.
        </p>
        <a href="#etapas" className="botao botao-primario text-lg">
          Começar
          <svg viewBox="0 0 24 24" className="h-[1.2em] w-[1.2em]" aria-hidden="true">
            <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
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
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-4">
          {ETAPAS.map((titulo, i) => (
            <li key={titulo} className="cartao flex flex-wrap items-start gap-4 p-5">
              <span
                className="flex h-[var(--alvo-min)] w-[var(--alvo-min)] shrink-0 items-center justify-center rounded-full bg-primaria text-xl font-bold text-primaria-texto"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div className="flex min-w-0 flex-1 basis-40 flex-col gap-1">
                <span className="sr-only">Etapa {i + 1}: </span>
                <span className="text-lg font-semibold leading-snug">{titulo}</span>
                <span className="text-texto-suave">Em breve</span>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
    </>
  );
}
