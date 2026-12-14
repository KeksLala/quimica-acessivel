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

export type ParteDoNome = { texto: string; prefixo?: IdPrefixo };

/**
 * Separa um nome em partes, marcando os prefixos para colorir.
 * "2-metilpropano" → ["2-", MET(met), "il", PROP(prop), "ano"]
 */
export function partesDoNome(nome: string): ParteDoNome[] {
  const partes: ParteDoNome[] = [];
  const regex = /pent|prop|but|met|et/g;
  let inicio = 0;
  for (const m of nome.matchAll(regex)) {
    const i = m.index ?? 0;
    if (i > inicio) partes.push({ texto: nome.slice(inicio, i) });
    partes.push({ texto: m[0], prefixo: m[0] as IdPrefixo });
    inicio = i + m[0].length;
  }
  if (inicio < nome.length) partes.push({ texto: nome.slice(inicio) });
  return partes;
}

export type GrupoDoNome = { prefixo: IdPrefixo; carbonos: number };

/**
 * Prefixos de um nome, na ordem em que aparecem, com o número de carbonos
 * de cada um. "2-metilbutano" → [{met, 1}, {but, 4}]
 */
export function gruposDoNome(nome: string): GrupoDoNome[] {
  return partesDoNome(nome)
    .filter((p): p is Required<ParteDoNome> => Boolean(p.prefixo))
    .map((p) => ({
      prefixo: p.prefixo,
      carbonos: PREFIXOS.find((x) => x.id === p.prefixo)?.carbonos ?? 0,
    }));
}
