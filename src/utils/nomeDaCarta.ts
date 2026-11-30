import type { Card } from '../types/card'

export function nomeDaCarta(carta: Card) {
  const face = carta.faces?.[carta.faceInicial ?? 0]
  return face ? face.printedName ?? face.name : carta.printedName ?? carta.name
}
