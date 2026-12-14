import type { Metadata } from "next";
import Cabecalho from "../../components/Cabecalho";
import JogoFase from "../../components/JogoFase";
import { FASE_A } from "../../fases/fases";

export const metadata: Metadata = {
  title: "Fase A: da estrutura para o nome",
};

export default function PaginaFaseA() {
  return (
    <>
      <Cabecalho />
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-6 sm:px-6 sm:py-10">
        <h1 className="flex flex-wrap items-center gap-2 text-xl font-bold">
          Fase A
          <span className="text-texto-suave">·</span>
          <span>Estrutura</span>
          <svg viewBox="0 0 24 24" className="h-[1em] w-[1em]" aria-label="para o">
            <path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>nome</span>
        </h1>
        <JogoFase fase={FASE_A} />
      </div>
    </>
  );
}
