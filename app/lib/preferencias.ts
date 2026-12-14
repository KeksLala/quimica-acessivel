/*
 * Preferências de acessibilidade (modo baixa visão, tamanho do texto,
 * espaçamento e vibração).
 *
 * Ficam guardadas apenas no navegador do estudante (localStorage) e são
 * aplicadas como atributos no <html>, onde o globals.css troca os tokens.
 * Nenhum dado é enviado para servidor.
 */

export type Preferencias = {
  baixaVisao: boolean;
  /** índice em ESCALAS */
  escala: number;
  espacamentoAmplo: boolean;
  vibracao: boolean;
};

export const ESCALAS = [1, 1.25, 1.5, 1.75, 2] as const;

export const PADRAO: Preferencias = {
  baixaVisao: false,
  escala: 0,
  espacamentoAmplo: false,
  vibracao: true,
};

const CHAVE = "quimica-acessivel:preferencias";

function lerDoArmazenamento(): Preferencias {
  try {
    const salvo = window.localStorage.getItem(CHAVE);
    if (salvo) {
      const p = { ...PADRAO, ...JSON.parse(salvo) } as Preferencias;
      p.escala = Math.min(Math.max(0, Math.round(p.escala)), ESCALAS.length - 1);
      return p;
    }
  } catch {
    // armazenamento indisponível (modo privado, bloqueio etc.)
  }
  // Sem preferência salva: respeita o "mais contraste" do sistema operacional
  const pedeContraste =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-contrast: more)").matches;
  return { ...PADRAO, baixaVisao: pedeContraste };
}

export function aplicarPreferencias(p: Preferencias) {
  const raiz = document.documentElement;
  raiz.dataset.modo = p.baixaVisao ? "baixa-visao" : "padrao";
  raiz.dataset.espacamento = p.espacamentoAmplo ? "amplo" : "normal";
  raiz.dataset.vibracao = p.vibracao ? "ligada" : "desligada";
  raiz.style.setProperty("--escala", String(ESCALAS[p.escala]));
}

/* --- pequena "store" para useSyncExternalStore ------------------------- */

let atual: Preferencias | null = null;
const ouvintes = new Set<() => void>();

export function obterPreferencias(): Preferencias {
  if (!atual) atual = lerDoArmazenamento();
  return atual;
}

export function obterPreferenciasServidor(): Preferencias {
  return PADRAO;
}

export function assinarPreferencias(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}

export function atualizarPreferencias(parcial: Partial<Preferencias>) {
  atual = { ...obterPreferencias(), ...parcial };
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(atual));
  } catch {
    // segue funcionando, só não lembra na próxima visita
  }
  aplicarPreferencias(atual);
  ouvintes.forEach((o) => o());
}

/** Usado pelo módulo de feedback para saber se deve vibrar. */
export function vibracaoAtiva(): boolean {
  return obterPreferencias().vibracao;
}

/*
 * Script que roda no <head> antes da página aparecer, para aplicar as
 * preferências salvas sem "piscar" o tema padrão. Mantém a mesma lógica de
 * lerDoArmazenamento/aplicarPreferencias acima.
 */
export const SCRIPT_PREFERENCIAS = `(function(){try{
var e=${JSON.stringify(ESCALAS)},p=null;
try{p=JSON.parse(localStorage.getItem(${JSON.stringify(CHAVE)})||"null")}catch(_){}
if(!p){p={baixaVisao:window.matchMedia&&matchMedia("(prefers-contrast: more)").matches}}
var r=document.documentElement,i=Math.min(Math.max(0,Math.round(p.escala||0)),e.length-1);
r.dataset.modo=p.baixaVisao?"baixa-visao":"padrao";
r.dataset.espacamento=p.espacamentoAmplo?"amplo":"normal";
r.dataset.vibracao=p.vibracao===false?"desligada":"ligada";
r.style.setProperty("--escala",String(e[i]));
}catch(_){}})();`;
