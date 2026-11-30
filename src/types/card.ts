export type Idioma = 'pt' | 'en'

export interface FaceDaCarta {
  name: string
  printedName?: string
  typeLine: string
  printedTypeLine?: string
  manaCost: string
  oracleText: string
  printedText?: string
  power?: string
  toughness?: string
  imageUrl?: string
}

export interface Card {
  id: string
  oracleId?: string
  name: string
  lang: Idioma
  printedName?: string
  typeLine: string
  printedTypeLine?: string
  manaCost: string
  oracleText: string
  printedText?: string
  keywords: string[]
  power?: string
  toughness?: string
  artist: string
  setName: string
  rarity: string
  imageUrl?: string
  adaptada?: boolean
  faces?: FaceDaCarta[]
  duplaFace?: boolean
  faceInicial?: number
  cores?: string[]
}
