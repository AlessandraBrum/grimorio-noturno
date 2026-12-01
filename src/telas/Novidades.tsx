import { useEffect } from 'react'
import { FimDeSecao } from '../components/SetaTopo'
import { usePreferencias } from '../contexto/usePreferencias'
import { formatarData, useNovidades } from '../hooks/useNovidades'

export function Novidades() {
  const { t, preferencias } = usePreferencias()
  const idioma = preferencias.idioma
  const n = t.novidades
  const { itens, estado, marcarVista } = useNovidades()

  useEffect(() => {
    if (estado === 'pronto') marcarVista()
  })

  return (
    <div className="tela">
      <div className="tela__topo">
        <h1 id="titulo-tela" tabIndex={-1} className="titulo-tela">
          {n.titulo}
        </h1>
        <p className="texto-apoio">{n.apoio}</p>
      </div>

      <p role="status" className={estado === 'pronto' ? 'visualmente-oculto' : 'texto-apoio'}>
        {estado === 'carregando' ? n.carregando : estado === 'erro' ? n.erro : ''}
      </p>

      {estado === 'pronto' && (
        <ol className="novidades">
          {itens.map((item) => (
            <li key={item.data + item.en.titulo} className="cartao novidade">
              <p className="novidade__fala">
                <time className="novidade__data" dateTime={item.data}>
                  {formatarData(item.data, idioma)}
                </time>
                <span className="visualmente-oculto">. </span>
                <strong className="novidade__titulo">{item[idioma].titulo}</strong>
                <span className="visualmente-oculto">. </span>
                <span className="novidade__texto">{item[idioma].texto}</span>
              </p>
            </li>
          ))}
        </ol>
      )}

      <a href="#sobre">{n.voltarSobre}</a>
      <FimDeSecao />
    </div>
  )
}
