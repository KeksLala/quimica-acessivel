import Link from "next/link";

/* Cabeçalho das páginas internas (a capa não usa, como no mockup). */
export default function Cabecalho() {
  return (
    <header className="bg-fundo">
      <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-5 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-3 text-texto no-underline">
          <svg viewBox="0 0 48 48" className="h-12 w-12 shrink-0" aria-hidden="true">
            <path d="M10 34 L24 14 L38 34" fill="none" stroke="var(--texto)" strokeWidth="4" strokeLinejoin="round" />
            <circle cx="10" cy="34" r="7" fill="var(--met)" stroke="var(--texto)" strokeWidth="2.5" />
            <circle cx="24" cy="14" r="7" fill="var(--et)" stroke="var(--texto)" strokeWidth="2.5" />
            <circle cx="38" cy="34" r="7" fill="var(--prop)" stroke="var(--texto)" strokeWidth="2.5" />
          </svg>
          <span className="min-w-0 text-xl font-bold leading-tight">Química Acessível</span>
          <span className="sr-only">(voltar para o início)</span>
        </Link>
      </div>
      <div className="faixa-identidade" aria-hidden="true" />
    </header>
  );
}
