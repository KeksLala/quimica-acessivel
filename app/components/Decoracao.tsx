/*
 * Enfeites da identidade visual (flores, sorriso, faixas, caderno).
 * São puramente decorativos: todos têm aria-hidden e somem no modo baixa
 * visão (classe baixa-visao:hidden aplicada por quem usa), para não
 * competir com o conteúdo.
 */

type ComClasse = { className?: string };

export function Flor({
  className,
  petalas = 8,
  cor = "var(--decor-rosa)",
  corInterna,
  centro = "var(--decor-laranja)",
}: ComClasse & {
  petalas?: number;
  cor?: string;
  corInterna?: string;
  centro?: string;
}) {
  const angulos = Array.from({ length: petalas }, (_, i) => (i * 360) / petalas);
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      {angulos.map((a) => (
        <ellipse key={a} cx="50" cy="25" rx="13" ry="24" fill={cor} transform={`rotate(${a} 50 50)`} />
      ))}
      {corInterna &&
        angulos.map((a) => (
          <ellipse key={`i${a}`} cx="50" cy="33" rx="7" ry="13" fill={corInterna} transform={`rotate(${a} 50 50)`} />
        ))}
      <circle cx="50" cy="50" r="13" fill={centro} />
    </svg>
  );
}

export function Sorriso({ className }: ComClasse) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <circle cx="50" cy="52" r="44" fill="#2b2527" />
      <circle cx="47" cy="48" r="44" fill="var(--decor-laranja)" stroke="#2b2527" strokeWidth="3" />
      <ellipse cx="35" cy="36" rx="5" ry="9" fill="#2b2527" transform="rotate(-8 35 36)" />
      <ellipse cx="60" cy="34" rx="5" ry="9" fill="#2b2527" transform="rotate(-8 60 34)" />
      <path d="M22 54 Q46 86 74 50" fill="none" stroke="#2b2527" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

/** Faixas curvas (arco-íris) presas num canto. */
export function Faixas({
  className,
  canto = "superior",
  cores = ["var(--decor-rosa)", "var(--decor-amarelo)", "var(--decor-laranja)", "var(--decor-roxo)"],
}: ComClasse & { canto?: "superior" | "inferior"; cores?: string[] }) {
  const cy = canto === "superior" ? 0 : 200;
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      {cores.map((cor, i) => (
        <circle key={i} cx="200" cy={cy} r={78 + i * 26} fill="none" stroke={cor} strokeWidth="19" />
      ))}
    </svg>
  );
}

/** Caderno aberto com estruturas desenhadas e caneta. */
export function Caderno({ className }: ComClasse) {
  const traco = "var(--decor-roxo)";
  const hexagono = (cx: number, cy: number, r: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return `${Math.round(cx + r * Math.cos(a))},${Math.round(cy + r * Math.sin(a))}`;
    }).join(" ");
  const pentagono = (cx: number, cy: number, r: number) =>
    Array.from({ length: 5 }, (_, i) => {
      const a = ((2 * Math.PI) / 5) * i - Math.PI / 2;
      return `${Math.round(cx + r * Math.cos(a))},${Math.round(cy + r * Math.sin(a))}`;
    }).join(" ");

  return (
    <svg viewBox="0 0 264 180" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke={traco} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        {/* bordas das folhas de baixo */}
        <path d="M14 40 Q66 24 121 44 L121 166 Q66 148 14 164 Z" />
        <path d="M129 44 Q184 24 236 40 L236 164 Q184 148 129 166 Z" />
        {/* folhas */}
        <path d="M20 34 Q70 18 122 38 L122 158 Q70 142 20 156 Z" fill="var(--decor-papel)" />
        <path d="M128 38 Q180 18 230 34 L230 156 Q180 142 128 158 Z" fill="var(--decor-papel)" />
        {/* página esquerda: anéis e cadeia */}
        <polygon points={hexagono(52, 80, 16)} fill="var(--decor-verde)" />
        <polygon points={hexagono(80, 80, 16)} fill="var(--decor-verde)" />
        <polygon points={hexagono(66, 118, 16)} fill="var(--decor-rosa)" />
        <path d="M36 66 l-8 -8 M96 72 l10 -8 l8 6 M82 132 l8 10" />
        {/* página direita: anel e cadeia em zigue-zague */}
        <polygon points={pentagono(176, 82, 16)} fill="var(--decor-rosa)" />
        <path d="M148 62 l10 -8 l10 8 M192 72 l10 -10 M146 120 l12 -9 l12 9 l12 -9 l12 9" />
      </g>
      {/* caneta */}
      <g transform="rotate(28 222 104)">
        <rect x="214" y="40" width="16" height="96" rx="7" fill="var(--decor-papel)" stroke={traco} strokeWidth="2.5" />
        <path d="M214 136 L222 158 L230 136 Z" fill="var(--decor-laranja)" stroke={traco} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M218 52 V118" stroke={traco} strokeWidth="2" />
      </g>
    </svg>
  );
}
