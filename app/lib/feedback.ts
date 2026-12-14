/*
 * Feedback tátil (vibração) com função de ensino.
 *
 * - Acerto: N pulsos curtos, N = número de carbonos (butano = 4 pulsos).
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
/** Tempo de um "passo" de contagem: usado também para acender as bolinhas. */
export const PASSO_MS = PULSO_MS + PAUSA_MS;

function vibrar(padrao: number | number[]) {
  if (typeof navigator === "undefined" || !("vibrate" in navigator)) return;
  if (!vibracaoAtiva()) return;
  try {
    navigator.vibrate(padrao);
  } catch {
    // alguns navegadores bloqueiam sem interação do usuário
  }
}

export function vibrarAcerto(carbonos: number) {
  const padrao: number[] = [];
  for (let i = 0; i < carbonos; i++) {
    padrao.push(PULSO_MS);
    if (i < carbonos - 1) padrao.push(PAUSA_MS);
  }
  vibrar(padrao);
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
