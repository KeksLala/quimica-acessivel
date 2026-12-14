import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import BarraAcessibilidade from "./components/BarraAcessibilidade";
import { SCRIPT_PREFERENCIAS } from "./lib/preferencias";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Química Acessível — Nomenclatura de hidrocarbonetos",
  description:
    "Jogo inclusivo para aprender a nomenclatura de hidrocarbonetos, pensado para estudantes surdos e com baixa visão.",
};

// Sem maximumScale/userScalable: o zoom do navegador continua liberado.
export const viewport: Viewport = {
  themeColor: "#fffdf8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-modo="padrao"
      data-espacamento="normal"
      className={`${poppins.variable} h-full antialiased`}
      // o script abaixo muda data-modo/--escala antes da hidratação
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_PREFERENCIAS }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a href="#conteudo" className="botao botao-primario pular-conteudo">
          Pular para o conteúdo
        </a>

        <BarraAcessibilidade />

        <header className="bg-fundo">
          <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-5 sm:px-6">
            <svg viewBox="0 0 48 48" className="h-12 w-12 shrink-0" aria-hidden="true">
              <path d="M10 34 L24 14 L38 34" fill="none" stroke="var(--texto)" strokeWidth="4" strokeLinejoin="round" />
              <circle cx="10" cy="34" r="7" fill="var(--met)" stroke="var(--texto)" strokeWidth="2.5" />
              <circle cx="24" cy="14" r="7" fill="var(--et)" stroke="var(--texto)" strokeWidth="2.5" />
              <circle cx="38" cy="34" r="7" fill="var(--prop)" stroke="var(--texto)" strokeWidth="2.5" />
            </svg>
            <p className="min-w-0 text-xl font-bold leading-tight">Química Acessível</p>
          </div>
          <div className="faixa-identidade" aria-hidden="true" />
        </header>

        <main id="conteudo" tabIndex={-1} className="flex flex-1 flex-col">
          {children}
        </main>

        <footer className="border-t-[length:var(--borda-largura)] border-borda bg-superficie">
          <p className="mx-auto w-full max-w-5xl px-4 py-5 text-texto-suave sm:px-6">
            Nenhum dado pessoal é armazenado. As preferências de acessibilidade
            ficam só neste navegador.
          </p>
        </footer>
      </body>
    </html>
  );
}
