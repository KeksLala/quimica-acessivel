import Link from "next/link";
import { Caderno, Faixas, Flor, Sorriso } from "./components/Decoracao";

/* Textos da capa — editem à vontade */
const AUTORAS = "Kessen Souza e Maria Lira";
const PROJETO = "Projeto PROINTER 3";
const DESCRICAO =
  "Um protótipo de jogo para aprender o nome dos hidrocarbonetos, pensado para estudantes surdos e com baixa visão. Ainda somos iniciantes e o projeto está em construção.";

export default function Capa() {
  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden bg-capa">
      {/* Enfeites de fundo (somem na baixa visão) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 baixa-visao:hidden">
        <Faixas canto="superior" className="absolute -right-16 -top-16 w-60 sm:-right-10 sm:w-96" />
        <Faixas
          canto="inferior"
          cores={["var(--decor-rosa)", "var(--decor-amarelo)", "var(--decor-laranja)"]}
          className="absolute -bottom-24 -right-24 w-72 sm:w-[28rem]"
        />
        <Flor
          petalas={10}
          cor="var(--decor-roxo)"
          centro="var(--decor-amarelo)"
          className="absolute -bottom-10 -left-12 w-44 sm:w-60"
        />
        <Flor petalas={8} cor="var(--decor-roxo)" centro="var(--decor-amarelo)" className="absolute left-3 top-36 w-8 sm:top-44 sm:w-10" />
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-10 px-5 pb-16 pt-12 sm:px-8 sm:pt-16">
        <section aria-labelledby="titulo-capa" className="cartao-capa relative w-full px-6 pb-10 pt-12 sm:px-10 sm:pb-12">
          {/* enfeites no canto do cartão */}
          <Flor
            cor="var(--decor-rosa)"
            corInterna="var(--decor-roxo)"
            className="pointer-events-none absolute -left-5 -top-8 w-16 sm:-left-8 sm:-top-10 sm:w-24 baixa-visao:hidden"
          />
          <Sorriso className="pointer-events-none absolute -bottom-7 -left-4 w-14 sm:-bottom-9 sm:-left-7 sm:w-20 baixa-visao:hidden" />

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <div className="flex min-w-0 flex-col gap-3 md:flex-1">
              <h1 id="titulo-capa" className="text-[2.1rem] font-bold leading-[1.05] sm:text-5xl">
                Química Acessível
              </h1>
              <p className="font-bold">Por: {AUTORAS}</p>
              <div className="prosa mt-2 text-texto-suave sm:text-lg">
                <p>{PROJETO}</p>
                <p>{DESCRICAO}</p>
              </div>
            </div>
            <Caderno className="mx-auto w-52 shrink-0 sm:w-64 md:w-72 baixa-visao:hidden" />
          </div>
        </section>

        <Link href="/jogo" className="botao botao-capa">
          <svg viewBox="0 0 24 24" className="h-[0.9em] w-[0.9em]" aria-hidden="true">
            <path d="M6 3.5v17l14-8.5z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          Jogar
        </Link>
      </div>
    </div>
  );
}
