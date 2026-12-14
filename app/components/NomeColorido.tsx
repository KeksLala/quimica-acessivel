import { CLASSES_PREFIXO, partesDoNome } from "../lib/prefixos";

/*
 * Mostra o nome de um composto com o prefixo destacado na cor do seu
 * código (ex.: BUT em amarelo). O destaque é um fundo com borda, nunca a
 * cor do texto, para manter o contraste.
 */
export default function NomeColorido({ nome }: { nome: string }) {
  return (
    <span className="font-bold tracking-wide">
      {partesDoNome(nome).map((parte, i) =>
        parte.prefixo ? (
          <span
            key={i}
            className={`${CLASSES_PREFIXO[parte.prefixo]} mx-[0.05em] rounded-md border-2 border-borda px-[0.2em] [box-decoration-break:clone]`}
          >
            {parte.texto.toUpperCase()}
          </span>
        ) : (
          <span key={i}>{parte.texto.toUpperCase()}</span>
        ),
      )}
    </span>
  );
}
