import { lerBloco } from '../api/ocr'
import { recortarRodape, type Quadro } from './barraDoNome'
import type { Ponto } from './contorno'

const SEMELHANCA_DO_ARTISTA = 0.7
const ARTISTA_SEM_COLECAO = 0.8
const PESO_DO_NUMERO = 1
const PESO_DA_COLECAO = 0.5
const NUMERO_COM_TOTAL = 3
const MARCA_DO_IDIOMA = /\bPH\b/
const MARCA_DE_JUIZ = 'JUDGE'

interface Impressao {
  nome: string
  colecao: string
  numero: string
  artista: string
  chaveDoArtista: string
}

export interface NomePeloRodape {
  nome: string
  nota: number
}

let impressoes: Promise<Impressao[]> | null = null

function chave(texto: string) {
  return texto.toUpperCase().normalize('NFD').replace(/[^A-Z0-9]/g, '')
}

function palavras(texto: string) {
  return texto.toUpperCase().replace(/[^A-Z0-9 ]/g, ' ')
}

export function carregarPhyrexiano() {
  impressoes ??= fetch(`${import.meta.env.BASE_URL}cartas/phyrexiano.json`)
    .then((resposta) => {
      if (!resposta.ok) throw new Error('lista indisponível')
      return resposta.json() as Promise<{ cartas: Omit<Impressao, 'chaveDoArtista'>[] }>
    })
    .then(({ cartas }) => cartas.map((carta) => ({ ...carta, chaveDoArtista: chave(carta.artista) })))
  impressoes.catch(() => {
    impressoes = null
  })
  return impressoes
}

function distancia(a: string, b: string) {
  let anterior = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const atual = [i]
    for (let j = 1; j <= b.length; j++) {
      atual.push(Math.min(anterior[j] + 1, atual[j - 1] + 1, anterior[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)))
    }
    anterior = atual
  }
  return anterior[b.length]
}

function semelhancaDoArtista(artista: string, lido: string) {
  if (!artista) return 0
  let melhor = 0
  for (let tamanho = Math.max(1, artista.length - 2); tamanho <= artista.length + 2; tamanho++) {
    for (let inicio = 0; inicio + tamanho <= Math.max(tamanho, lido.length); inicio++) {
      melhor = Math.max(melhor, 1 - distancia(artista, lido.slice(inicio, inicio + tamanho)) / artista.length)
    }
  }
  return melhor
}

function numeroBate(numero: string, lidos: string[]) {
  return lidos.some((lido) => lido === numero || (lido.startsWith(numero) && lido.length >= numero.length + NUMERO_COM_TOTAL))
}

function temMarca(texto: string) {
  return MARCA_DO_IDIOMA.test(palavras(texto)) || chave(texto).includes(MARCA_DE_JUIZ)
}

function pontuar(lista: Impressao[], linhaDeCima: string, linhaDeBaixo: string) {
  const comMarca = MARCA_DO_IDIOMA.test(palavras(linhaDeBaixo))
  const deJuiz = chave(`${linhaDeCima}${linhaDeBaixo}`).includes(MARCA_DE_JUIZ)
  const lido = chave(comMarca ? linhaDeBaixo : `${linhaDeCima}${linhaDeBaixo}`)
  const numeros = (linhaDeCima.match(/\d+/g) ?? []).map((numero) => numero.replace(/^0+/, ''))
  const notas = new Map<string, number>()
  for (const impressao of lista) {
    if (impressao.colecao ? !comMarca : !deJuiz) continue
    const artista = semelhancaDoArtista(impressao.chaveDoArtista, lido)
    if (artista < (impressao.colecao ? SEMELHANCA_DO_ARTISTA : ARTISTA_SEM_COLECAO)) continue
    const numero = impressao.numero && numeroBate(impressao.numero, numeros) ? PESO_DO_NUMERO : 0
    const colecao = impressao.colecao && chave(linhaDeBaixo).includes(impressao.colecao) ? PESO_DA_COLECAO : 0
    const nota = artista + numero + colecao
    if (nota > (notas.get(impressao.nome) ?? 0)) notas.set(impressao.nome, nota)
  }
  return [...notas].map(([nome, nota]) => ({ nome, nota })).sort((a, b) => b.nota - a.nota)
}

export async function lerRodape(quadro: Quadro, orientacoes: Ponto[][]): Promise<NomePeloRodape[]> {
  const lista = await carregarPhyrexiano().catch(() => null)
  if (!lista) return []
  for (const cantos of orientacoes) {
    const linhas = await lerBloco(recortarRodape(quadro, cantos))
    const indice = linhas.findIndex(temMarca)
    if (indice < 0) continue
    const comMarca = MARCA_DO_IDIOMA.test(palavras(linhas[indice]))
    const corte = comMarca ? indice : linhas.length
    const achados = pontuar(lista, linhas.slice(0, corte).join(' '), linhas.slice(corte).join(' '))
    if (achados.length) return achados
  }
  return []
}
