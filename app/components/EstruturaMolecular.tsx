import type { Estrutura } from "../fases/fases";

/*
 * Desenha uma cadeia carbônica: bolinhas = carbonos, traços = ligações.
 * Com apoio de cor, cada bolinha recebe a cor do seu prefixo (cadeia
 * principal x ramificação); sem apoio, todas ficam cinza e o estudante
 * precisa contar. `acesos` acende as bolinhas na ordem definida nos dados.
 */
type Props = {
  estrutura: Estrutura;
  apoioDeCor: boolean;
  acesos?: number;
  className?: string;
};

const RAIO = 22;
const MARGEM = RAIO + 16;

export default function EstruturaMolecular({ estrutura, apoioDeCor, acesos = 0, className }: Props) {
  const { atomos, ligacoes, descricao } = estrutura;
  const xs = atomos.map((a) => a.x);
  const ys = atomos.map((a) => a.y);
  const minX = Math.min(...xs) - MARGEM;
  const minY = Math.min(...ys) - MARGEM;
  const largura = Math.max(...xs) - Math.min(...xs) + MARGEM * 2;
  const altura = Math.max(...ys) - Math.min(...ys) + MARGEM * 2;

  return (
    <svg
      viewBox={`${minX} ${minY} ${largura} ${altura}`}
      className={className}
      role="img"
      aria-label={descricao}
    >
      {ligacoes.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={atomos[a].x}
          y1={atomos[a].y}
          x2={atomos[b].x}
          y2={atomos[b].y}
          stroke="var(--texto)"
          strokeWidth="7"
          strokeLinecap="round"
        />
      ))}
      {atomos.map((atomo, i) => {
        const aceso = atomo.ordem < acesos;
        return (
          <g key={i} className={`carbono ${aceso ? "carbono-aceso" : ""}`}>
            {aceso && (
              <circle cx={atomo.x} cy={atomo.y} r={RAIO + 9} fill="none" stroke="var(--primaria)" strokeWidth="5" />
            )}
            <circle
              cx={atomo.x}
              cy={atomo.y}
              r={RAIO}
              fill={apoioDeCor ? `var(--${atomo.prefixo})` : "var(--carbono-neutro)"}
              stroke="var(--texto)"
              strokeWidth="4"
            />
          </g>
        );
      })}
    </svg>
  );
}
