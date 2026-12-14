/*
 * Sistema visual dos prefixos.
 * Cada prefixo tem: uma cor (token CSS) e uma forma cujo número de vértices
 * é o número de carbonos. Assim o estudante aprende contando, e a
 * informação nunca depende só da cor.
 */

export type IdPrefixo = "met" | "et" | "prop" | "but" | "pent";

export type Prefixo = {
  id: IdPrefixo;
  prefixo: string;
  carbonos: number;
  forma: string;
  exemplo: string;
};

export const PREFIXOS: Prefixo[] = [
  { id: "met", prefixo: "met-", carbonos: 1, forma: "ponto", exemplo: "metano" },
  { id: "et", prefixo: "et-", carbonos: 2, forma: "segmento", exemplo: "etano" },
  { id: "prop", prefixo: "prop-", carbonos: 3, forma: "triângulo", exemplo: "propano" },
  { id: "but", prefixo: "but-", carbonos: 4, forma: "quadrado", exemplo: "butano" },
  { id: "pent", prefixo: "pent-", carbonos: 5, forma: "pentágono", exemplo: "pentano" },
];

/* Classes escritas por extenso para o Tailwind encontrar na compilação */
export const CLASSES_PREFIXO: Record<IdPrefixo, string> = {
  met: "bg-met text-met-texto",
  et: "bg-et text-et-texto",
  prop: "bg-prop text-prop-texto",
  but: "bg-but text-but-texto",
  pent: "bg-pent text-pent-texto",
};
