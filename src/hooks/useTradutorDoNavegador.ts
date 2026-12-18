import { useSyncExternalStore } from 'react'

export function idiomaDoTradutor(): string {
  if (typeof document === 'undefined') return ''
  const raiz = document.documentElement
  return /\btranslated-(ltr|rtl)\b/.test(raiz.className) ? raiz.lang : ''
}

function observar(avisar: () => void) {
  const observador = new MutationObserver(avisar)
  observador.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'lang'] })
  return () => observador.disconnect()
}

export function useTradutorDoNavegador() {
  return useSyncExternalStore(observar, idiomaDoTradutor, () => '')
}
