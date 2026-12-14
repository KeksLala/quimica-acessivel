/*
 * Feedback tátil (vibração) com função de ensino.
 *
 * - Acerto: um grupo de pulsos curtos para cada prefixo do nome, na ordem
 *   do nome, com uma pausa maior entre os grupos.
 *   butano = 4 pulsos; 2-metilbutano = 1 pulso (MET) … pausa … 4 pulsos (BUT).
 * - Erro: um pulso longo, bem diferente dos de acerto.
 * - Fase concluída: padrão próprio (curto-curto-longo).
 * - Carbono adicionado (para a fase nome → estrutura): um pulso curto.
 *
 * A vibração é sempre um complemento: o mesmo retorno aparece na tela com
 * ícone, cor e texto. Só funciona em aparelhos e navegadores compatíveis
 * (a maioria dos Android; o Safari do iPhone não suporta).
 */
import { vibracaoAtiva } from "./preferencias";

/** Duração de cada pulso de acerto e do intervalo entre eles (ms). */
export const PULSO_MS = 120;
export const PAUSA_MS = 180;

function vibrar(padrao: number | number[]) {
  if (typeof navigator === "undefined" || !("vibrate" in navigator)) return;
  if (!vibracaoAtiva()) return;
  try {
    navigator.vibrate(padrao);
  } catch {
    // alguns navegadores bloqueiam sem interação do usuário
  }
}

/** Pausa entre os grupos de prefixos (ms). */
export const PAUSA_GRUPO_MS = 650;

/**
 * Monta o padrão de vibração do acerto e o instante (ms) em que cada pulso
 * começa. Os instantes são usados para acender as bolinhas no mesmo ritmo.
 */
export function agendaDoAcerto(grupos: number[]) {
  const padrao: number[] = [];
  const inicios: number[] = [];
  let t = 0;
  grupos.forEach((n, g) => {
    for (let i = 0; i < n; i++) {
      inicios.push(t);
      padrao.push(PULSO_MS);
      t += PULSO_MS;
      const fimDoGrupo = i === n - 1;
      const ultimoGrupo = g === grupos.length - 1;
      if (fimDoGrupo && ultimoGrupo) break;
      const pausa = fimDoGrupo ? PAUSA_GRUPO_MS : PAUSA_MS;
      padrao.push(pausa);
      t += pausa;
    }
  });
  return { padrao, inicios };
}

export function vibrarAcerto(grupos: number[]) {
  vibrar(agendaDoAcerto(grupos).padrao);
}

export function vibrarErro() {
  vibrar(700);
}

export function vibrarFaseConcluida() {
  vibrar([100, 80, 100, 80, 450]);
}

export function vibrarCarbono() {
  vibrar(40);
}
