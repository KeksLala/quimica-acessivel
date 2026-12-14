/*
 * Desenha a forma de um prefixo: os carbonos são os pontos nos vértices.
 * 1 = ponto, 2 = segmento, 3 = triângulo, 4 = quadrado, 5 = pentágono.
 * Usa currentColor, então herda a cor de texto do selo onde estiver.
 */
type Props = {
  carbonos: number;
  className?: string;
};

function vertices(n: number): [number, number][] {
  if (n === 1) return [[50, 50]];
  if (n === 2) return [[20, 50], [80, 50]];
  const raio = 36;
  // começa no topo; quadrado girado 45° para ficar "em pé"
  const inicio = n === 4 ? -Math.PI / 4 : -Math.PI / 2;
  return Array.from({ length: n }, (_, i) => {
    const a = inicio + (i * 2 * Math.PI) / n;
    return [
      Math.round((50 + raio * Math.cos(a)) * 10) / 10,
      Math.round((52 + raio * Math.sin(a)) * 10) / 10,
    ];
  });
}

export default function FormaPrefixo({ carbonos, className }: Props) {
  const pts = vertices(carbonos);
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {pts.length > 1 && (
        <polygon
          points={pts.map((p) => p.join(",")).join(" ")}
          fill="none"
          stroke="currentColor"
          strokeLinejoin="round"
          style={{ strokeWidth: "var(--traco-forma)" }}
        />
      )}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={carbonos === 1 ? 16 : 10} fill="currentColor" />
      ))}
    </svg>
  );
}
