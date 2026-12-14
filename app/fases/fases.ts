/*
 * Dados das fases do jogo.
 *
 * Cada estrutura é desenhada a partir de átomos (bolinhas = carbonos) com
 * coordenadas x/y e das ligações entre eles. O campo `prefixo` diz a cor de
 * apoio da bolinha (cadeia principal x ramificação) e `ordem` é a sequência
 * em que as bolinhas acendem quando o estudante acerta (sincronizada com os
 * pulsos de vibração).
 */
import type { IdPrefixo } from "../lib/prefixos";

export type Atomo = {
  x: number;
  y: number;
  prefixo: IdPrefixo;
  ordem: number;
};

export type Estrutura = {
  atomos: Atomo[];
  /** pares de índices em `atomos`; por enquanto só ligações simples */
  ligacoes: [number, number][];
  /** descrição para leitor de tela */
  descricao: string;
};

export type Exercicio = {
  id: string;
  estrutura: Estrutura;
  /** true = bolinhas coloridas (dica); false = cinza, o aluno conta */
  apoioDeCor: boolean;
  opcoes: string[];
  correta: string;
  /** frase curta mostrada no erro */
  dica: string;
  /** frases curtas mostradas no acerto */
  explicacao: string[];
};

export type Fase = {
  id: string;
  titulo: string;
  modalidade: "estrutura-para-nome" | "nome-para-estrutura";
  exercicios: Exercicio[];
};

/* --- estruturas ---------------------------------------------------------- */

// Cadeia em zigue-zague: n carbonos, todos com a cor do prefixo da cadeia
function cadeiaSimples(n: number, prefixo: IdPrefixo): Pick<Estrutura, "atomos" | "ligacoes"> {
  const atomos = Array.from({ length: n }, (_, i) => ({
    x: i * 70,
    y: i % 2 === 0 ? 40 : 0,
    prefixo,
    ordem: i,
  }));
  const ligacoes = Array.from({ length: n - 1 }, (_, i) => [i, i + 1] as [number, number]);
  return { atomos, ligacoes };
}

const BUTANO: Estrutura = {
  ...cadeiaSimples(4, "but"),
  descricao: "Quatro carbonos ligados em sequência por ligações simples.",
};

const PENTANO: Estrutura = {
  ...cadeiaSimples(5, "pent"),
  descricao: "Cinco carbonos ligados em sequência por ligações simples.",
};

// Cadeia principal de 3 (prop) na horizontal; 1 carbono (met) para cima no meio
const METILPROPANO: Estrutura = {
  atomos: [
    { x: 0, y: 70, prefixo: "prop", ordem: 0 },
    { x: 80, y: 70, prefixo: "prop", ordem: 1 },
    { x: 160, y: 70, prefixo: "prop", ordem: 2 },
    { x: 80, y: 0, prefixo: "met", ordem: 3 },
  ],
  ligacoes: [
    [0, 1],
    [1, 2],
    [1, 3],
  ],
  descricao:
    "Um carbono central ligado a outros três carbonos. Cada um desses três está ligado só ao central. Todas as ligações são simples.",
};

// Cadeia principal de 4 (but) em zigue-zague; 1 carbono (met) no carbono 2
const METILBUTANO: Estrutura = {
  atomos: [
    { x: 0, y: 110, prefixo: "but", ordem: 0 },
    { x: 70, y: 70, prefixo: "but", ordem: 1 },
    { x: 140, y: 110, prefixo: "but", ordem: 2 },
    { x: 210, y: 70, prefixo: "but", ordem: 3 },
    { x: 70, y: 0, prefixo: "met", ordem: 4 },
  ],
  ligacoes: [
    [0, 1],
    [1, 2],
    [2, 3],
    [1, 4],
  ],
  descricao:
    "Uma sequência de quatro carbonos. O segundo carbono da sequência tem mais um carbono ligado a ele. Todas as ligações são simples.",
};

/* --- fases --------------------------------------------------------------- */

export const FASE_A: Fase = {
  id: "fase-a",
  titulo: "Da estrutura para o nome",
  modalidade: "estrutura-para-nome",
  exercicios: [
    {
      id: "a1",
      estrutura: BUTANO,
      apoioDeCor: true,
      opcoes: ["propano", "butano", "pentano", "2-metilpropano"],
      correta: "butano",
      dica: "Conte as bolinhas.",
      explicacao: ["4 carbonos em fila.", "4 é BUT."],
    },
    {
      id: "a2",
      estrutura: METILPROPANO,
      apoioDeCor: true,
      opcoes: ["butano", "2-metilpropano", "2-metilbutano", "propano"],
      correta: "2-metilpropano",
      dica: "Uma bolinha está fora da fila.",
      explicacao: ["A fila tem 3 carbonos: PROP.", "Fora da fila tem 1: METIL."],
    },
    {
      id: "a3",
      estrutura: PENTANO,
      apoioDeCor: false,
      opcoes: ["butano", "pentano", "2-metilbutano", "propano"],
      correta: "pentano",
      dica: "Conte as bolinhas.",
      explicacao: ["5 carbonos em fila.", "5 é PENT."],
    },
    {
      id: "a4",
      estrutura: METILBUTANO,
      apoioDeCor: false,
      opcoes: ["pentano", "2-metilpropano", "2-metilbutano", "butano"],
      correta: "2-metilbutano",
      dica: "Ache a fila mais longa. Depois, a bolinha de fora.",
      explicacao: ["A fila tem 4 carbonos: BUT.", "Fora da fila tem 1: METIL."],
    },
  ],
};

/** Número total de carbonos (usado nos pulsos de vibração do acerto). */
export function totalDeCarbonos(estrutura: Estrutura) {
  return estrutura.atomos.length;
}
