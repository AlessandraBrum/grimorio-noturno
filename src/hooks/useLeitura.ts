import { useEffect, useRef, useState } from 'react'
import { usePreferencias } from '../contexto/usePreferencias'
import { idiomaDoTradutor } from './useTradutorDoNavegador'

export type EstadoLeitura = 'parado' | 'lendo' | 'pausado'

export const VELOCIDADE_MINIMA = 0.5
export const VELOCIDADE_MAXIMA = 10

interface Trecho {
  inicio: number
  texto: string
}

function dividirEmTrechos(texto: string): Trecho[] {
  const trechos: Trecho[] = []
  const padrao = /[^.!?;:\n]+[.!?;:\n]*\s*/g
  let encontrado: RegExpExecArray | null
  while ((encontrado = padrao.exec(texto)) !== null) {
    if (encontrado[0].trim()) trechos.push({ inicio: encontrado.index, texto: encontrado[0] })
  }
  return trechos
}

const ESPERA_DO_TRADUTOR_MS = 2500
const VELOCIDADE_MAXIMA_VOZ_ONLINE = 2

function vozPara(idioma: string) {
  const base = idioma.toLowerCase().split('-')[0]
  const vozes = window.speechSynthesis.getVoices().filter((voz) => voz.lang.toLowerCase().split('-')[0] === base)
  return vozes.find((voz) => voz.localService) ?? vozes[0] ?? null
}

async function textoTraduzido(fonte: HTMLElement, original: string, continuar: () => boolean) {
  const inicio = Date.now()
  while (Date.now() - inicio < ESPERA_DO_TRADUTOR_MS) {
    if (!continuar()) return null
    const texto = fonte.textContent?.trim() ?? ''
    if (fonte.querySelector('font') && texto && texto !== original.trim()) return texto
    await new Promise((resolver) => setTimeout(resolver, 100))
  }
  return null
}

function limitar(velocidade: number) {
  if (!Number.isFinite(velocidade)) return 1
  return Math.min(VELOCIDADE_MAXIMA, Math.max(VELOCIDADE_MINIMA, velocidade))
}

export function useLeitura() {
  const disponivel = typeof window !== 'undefined' && 'speechSynthesis' in window
  const { preferencias, mudar } = usePreferencias()
  const velocidade = limitar(preferencias.velocidade)
  const [estado, setEstado] = useState<EstadoLeitura>('parado')
  const [vozOnline, setVozOnline] = useState(false)

  const textoRef = useRef('')
  const idiomaRef = useRef('')
  const vozRef = useRef<SpeechSynthesisVoice | null>(null)
  const posicaoRef = useRef(0)
  const geracaoRef = useRef(0)
  const velocidadeRef = useRef(velocidade)
  const estadoRef = useRef<EstadoLeitura>('parado')

  useEffect(() => {
    velocidadeRef.current = velocidade
  }, [velocidade])

  function mudarEstado(novo: EstadoLeitura) {
    estadoRef.current = novo
    setEstado(novo)
  }

  useEffect(() => {
    return () => {
      geracaoRef.current += 1
      if (disponivel) window.speechSynthesis.cancel()
    }
  }, [disponivel])

  function falarAPartirDe(posicao: number) {
    const geracao = ++geracaoRef.current
    window.speechSynthesis.cancel()

    const restante = textoRef.current.slice(posicao)
    const trechos = dividirEmTrechos(restante).map((trecho) => ({
      inicio: posicao + trecho.inicio,
      texto: trecho.texto,
    }))

    if (trechos.length === 0) {
      posicaoRef.current = 0
      mudarEstado('parado')
      return
    }

    trechos.forEach((trecho, indice) => {
      const fala = new SpeechSynthesisUtterance(trecho.texto)
      fala.lang = idiomaRef.current
      if (vozRef.current) fala.voice = vozRef.current
      fala.rate = vozRef.current && !vozRef.current.localService
        ? Math.min(velocidadeRef.current, VELOCIDADE_MAXIMA_VOZ_ONLINE)
        : velocidadeRef.current
      fala.onstart = () => {
        if (geracao === geracaoRef.current) posicaoRef.current = trecho.inicio
      }
      fala.onboundary = (evento) => {
        if (geracao === geracaoRef.current) posicaoRef.current = trecho.inicio + evento.charIndex
      }
      fala.onend = () => {
        if (geracao !== geracaoRef.current) return
        if (indice === trechos.length - 1) {
          posicaoRef.current = 0
          mudarEstado('parado')
        }
      }
      fala.onerror = () => {
        if (geracao !== geracaoRef.current) return
        posicaoRef.current = 0
        mudarEstado('parado')
      }
      window.speechSynthesis.speak(fala)
    })

    mudarEstado('lendo')
  }

  function comecar(texto: string, idioma: string, voz: SpeechSynthesisVoice | null) {
    textoRef.current = texto
    idiomaRef.current = idioma
    vozRef.current = voz
    setVozOnline(Boolean(voz && !voz.localService))
    posicaoRef.current = 0
    falarAPartirDe(0)
  }

  function ler(texto: string, idioma: string, fonte?: HTMLElement | null) {
    if (!disponivel) return
    const idiomaTraduzido = idiomaDoTradutor()
    const mesmoIdioma = idiomaTraduzido.split('-')[0].toLowerCase() === idioma.split('-')[0].toLowerCase()
    if (!idiomaTraduzido || mesmoIdioma || !fonte) return comecar(texto, idioma, null)
    const geracao = ++geracaoRef.current
    window.speechSynthesis.cancel()
    void textoTraduzido(fonte, texto, () => geracao === geracaoRef.current).then((traduzido) => {
      if (geracao !== geracaoRef.current) return
      const idiomaAgora = idiomaDoTradutor()
      if (traduzido && idiomaAgora) comecar(traduzido, idiomaAgora, vozPara(idiomaAgora))
      else comecar(texto, idioma, null)
    })
  }

  function pausar() {
    if (!disponivel || estadoRef.current !== 'lendo') return
    geracaoRef.current += 1
    window.speechSynthesis.cancel()
    mudarEstado('pausado')
  }

  function continuar() {
    if (!disponivel || estadoRef.current !== 'pausado') return
    falarAPartirDe(posicaoRef.current)
  }

  function parar() {
    if (!disponivel) return
    geracaoRef.current += 1
    window.speechSynthesis.cancel()
    posicaoRef.current = 0
    mudarEstado('parado')
  }

  function setVelocidade(nova: number) {
    const valor = limitar(nova)
    velocidadeRef.current = valor
    mudar('velocidade', valor)
    if (disponivel && estadoRef.current === 'lendo') falarAPartirDe(posicaoRef.current)
  }

  const vozLimitada = vozOnline && velocidade > VELOCIDADE_MAXIMA_VOZ_ONLINE

  return { disponivel, estado, velocidade, vozLimitada, setVelocidade, ler, pausar, continuar, parar }
}

export type Leitura = ReturnType<typeof useLeitura>
