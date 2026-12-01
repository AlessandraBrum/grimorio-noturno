import { useEffect, useState } from 'react'
import type { Idioma } from '../types/card'

export interface Novidade {
  data: string
  pt: { titulo: string; texto: string }
  en: { titulo: string; texto: string }
}

export type EstadoNovidades = 'carregando' | 'pronto' | 'erro'

const CHAVE_VISTA = 'grimorio-noturno:novidades-vista'
const EVENTO_VISTA = 'grimorio-noturno:novidades-vista'

let pedido: Promise<Novidade[]> | undefined

function carregar() {
  pedido ??= fetch('/novidades.json', { cache: 'no-cache' })
    .then((resposta) => {
      if (!resposta.ok) throw new Error(String(resposta.status))
      return resposta.json() as Promise<Novidade[]>
    })
    .then((lista) => [...lista].sort((a, b) => b.data.localeCompare(a.data)))
    .catch((erro) => {
      pedido = undefined
      throw erro
    })
  return pedido
}

function lerVista() {
  try {
    return localStorage.getItem(CHAVE_VISTA) ?? ''
  } catch {
    return ''
  }
}

export function formatarData(data: string, idioma: Idioma) {
  const [ano, mes, dia] = data.split('-').map(Number)
  return new Intl.DateTimeFormat(idioma === 'pt' ? 'pt-BR' : 'en', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(ano, mes - 1, dia),
  )
}

export function useNovidades() {
  const [itens, setItens] = useState<Novidade[]>([])
  const [estado, setEstado] = useState<EstadoNovidades>('carregando')
  const [vista, setVista] = useState(lerVista)

  useEffect(() => {
    let ativo = true
    carregar()
      .then((lista) => {
        if (!ativo) return
        setItens(lista)
        setEstado('pronto')
      })
      .catch(() => {
        if (ativo) setEstado('erro')
      })
    const aoVer = () => setVista(lerVista())
    window.addEventListener(EVENTO_VISTA, aoVer)
    return () => {
      ativo = false
      window.removeEventListener(EVENTO_VISTA, aoVer)
    }
  }, [])

  const maisRecente = itens[0]?.data ?? ''
  const temNova = maisRecente !== '' && maisRecente > vista

  function marcarVista() {
    if (!maisRecente || maisRecente <= lerVista()) return
    try {
      localStorage.setItem(CHAVE_VISTA, maisRecente)
    } catch {
      return
    }
    window.dispatchEvent(new Event(EVENTO_VISTA))
  }

  return { itens, estado, temNova, marcarVista }
}
