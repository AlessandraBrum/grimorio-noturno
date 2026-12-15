import { useEffect } from 'react'
import { FimDeSecao } from '../components/SetaTopo'
import { usePreferencias } from '../contexto/usePreferencias'
import { formatarData, useNovidades, type Novidade } from '../hooks/useNovidades'

export function Novidades() {
  const { t, preferencias } = usePreferencias()
  const idioma = preferencias.idioma
  const n = t.novidades
  const { itens, estado, marcarVista } = useNovidades()
  const grupos = itens.reduce<Novidade[][]>((lista, item) => {
    const ultimo = lista[lista.length - 1]
    if (ultimo && ultimo[0].data === item.data) ultimo.push(item)
    else lista.push([item])
    return lista
  }, [])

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
          {grupos.map((grupo) => {
            const data = (
              <time className="novidade__data" dateTime={grupo[0].data}>
                {formatarData(grupo[0].data, idioma)}
              </time>
            )
            if (grupo.length === 1) {
              const item = grupo[0]
              return (
                <li key={item.data + item.en.titulo} className="cartao novidade">
                  <p className="novidade__fala">
                    {data}
                    <span className="visualmente-oculto">. </span>
                    <strong className="novidade__titulo">{item[idioma].titulo}</strong>
                    <span className="visualmente-oculto">. </span>
                    <span className="novidade__texto">{item[idioma].texto}</span>
                  </p>
                </li>
              )
            }
            return (
              <li key={grupo[0].data} className="cartao novidade">
                <p className="novidade__fala">{data}</p>
                <ul className="novidade__topicos">
                  {grupo.map((item) => (
                    <li key={item.en.titulo}>
                      <p className="novidade__fala">
                        <strong className="novidade__titulo">{item[idioma].titulo}</strong>
                        <span className="visualmente-oculto">. </span>
                        <span className="novidade__texto">{item[idioma].texto}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      )}

      <a href="#sobre">{n.voltarSobre}</a>
      <FimDeSecao />
    </div>
  )
}
