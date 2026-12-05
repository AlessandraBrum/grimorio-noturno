import { useState } from 'react'
import { FimDeSecao } from '../components/SetaTopo'
import { usePreferencias } from '../contexto/usePreferencias'
import { GLOSSARIO, type Categoria, type Termo, type Variacao } from '../data/glossario'

function normalizarBusca(texto: string) {
  return texto.normalize('NFD').replace(/[\p{Diacritic}\s-]/gu, '').toLowerCase()
}

function bate(textos: string[], procurado: string) {
  return textos.some((texto) => normalizarBusca(texto).includes(procurado))
}

function nomesDaVariacao(variacao: Variacao) {
  return [variacao.original, ...Object.values(variacao.nome)]
}

const ABAS: Array<Categoria | 'todas'> = ['todas', 'tipos', 'regras', 'palavras']

interface Cartao {
  chave: string
  termo: Termo
  variacao?: Variacao
}

export function Glossario() {
  const { t, preferencias } = usePreferencias()
  const idioma = preferencias.idioma
  const [filtro, setFiltro] = useState('')
  const [aba, setAba] = useState<Categoria | 'todas'>('todas')

  const procurado = normalizarBusca(filtro.trim())
  const principais: Cartao[] = []
  const sugestoes: string[] = []
  const pelasTags: Termo[] = []

  for (const termo of GLOSSARIO) {
    if (!procurado) {
      if (aba === 'todas' || termo.categoria === aba) principais.push({ chave: termo.id, termo })
      continue
    }
    const variacoes = termo.variacoes ?? []
    if (bate([...Object.values(termo.nome), termo.original, termo.adaptacao ?? ''], procurado)) {
      principais.push({ chave: termo.id, termo })
      continue
    }
    const achadas = variacoes.filter((variacao) => bate(nomesDaVariacao(variacao), procurado))
    if (achadas.length > 0) {
      achadas.forEach((variacao) => principais.push({ chave: `${termo.id}-${variacao.original}`, termo, variacao }))
      sugestoes.push(
        termo.nome[idioma],
        ...variacoes.filter((variacao) => !achadas.includes(variacao)).map((variacao) => variacao.nome[idioma]),
      )
      continue
    }
    if (bate(termo.tags, procurado)) pelasTags.push(termo)
  }

  if (principais.length === 0) pelasTags.forEach((termo) => principais.push({ chave: termo.id, termo }))
  else sugestoes.push(...pelasTags.map((termo) => termo.nome[idioma]))

  const nomeDoCartao = (cartao: Cartao) => (cartao.variacao ?? cartao.termo).nome[idioma]
  principais.sort((a, b) => nomeDoCartao(a).localeCompare(nomeDoCartao(b), idioma))
  const listaSugestoes = [...new Set(sugestoes)]
  const nada = principais.length === 0 && listaSugestoes.length === 0

  return (
    <div className="tela">
      <div className="tela__topo">
        <h1 id="titulo-tela" tabIndex={-1} className="titulo-tela">
          {t.glossario.titulo}
        </h1>
        <p className="texto-apoio">{t.glossario.apoio}</p>
        <a href="https://magic.wizards.com/en/rules">{t.glossario.regrasOficiais}</a>
      </div>

      <div className="campo">
        <label htmlFor="filtro-glossario" className="campo__rotulo">
          {t.glossario.procurar}
        </label>
        <input
          id="filtro-glossario"
          className="campo__entrada"
          type="search"
          placeholder={t.glossario.exemplo}
          value={filtro}
          onChange={(evento) => setFiltro(evento.target.value)}
        />
      </div>

      <div className="faces__botoes glossario__abas" role="group" aria-label={t.glossario.mostrar}>
        {ABAS.map((id) => (
          <button key={id} type="button" className="faces__botao" aria-pressed={aba === id} onClick={() => setAba(id)}>
            {t.glossario.abas[id]}
          </button>
        ))}
      </div>
      {procurado && aba !== 'todas' && <p className="texto-apoio">{t.glossario.buscandoEmTodas}</p>}

      <p role="status" className="visualmente-oculto">
        {nada ? t.glossario.nenhum : ''}
      </p>

      {nada && <p className="texto-apoio">{t.glossario.nenhum}</p>}

      {principais.length > 0 && (
        <dl className="lista-termos">
          {principais.map(({ chave, termo, variacao }) => (
            <div key={chave} className="cartao">
              <dt className="termo__nome">
                {(variacao ?? termo).nome[idioma]}{' '}
                {idioma === 'pt' && (variacao ?? termo).original !== (variacao ?? termo).nome.pt && (
                  <span lang="en" className="termo__original">
                    {(variacao ?? termo).original}
                  </span>
                )}
              </dt>
              {idioma === 'pt' && termo.adaptacao && (
                <dd className="termo__adaptacao">{t.glossario.adaptacao(termo.adaptacao)}</dd>
              )}
              <dd className="termo__definicao">{termo.definicao[idioma]}</dd>
              {variacao?.detalhe && <dd className="termo__definicao">{variacao.detalhe[idioma]}</dd>}
              {variacao && <dd className="termo__familia">{t.glossario.familia(termo.nome[idioma])}</dd>}
              {!variacao && termo.variacoes && (
                <dd className="termo__variacoes">
                  <p className="termo__variacoes-titulo">{t.glossario.variacoes}</p>
                  <ul>
                    {termo.variacoes.map((item) => (
                      <li key={item.original}>
                        {item.nome[idioma]}{' '}
                        {idioma === 'pt' && item.original !== item.nome.pt && (
                          <span lang="en" className="termo__original">
                            {item.original}
                          </span>
                        )}
                        {item.detalhe && <>: {item.detalhe[idioma]}</>}
                      </li>
                    ))}
                  </ul>
                </dd>
              )}
            </div>
          ))}
        </dl>
      )}

      {listaSugestoes.length > 0 && (
        <section className="glossario__sugestoes" aria-labelledby="titulo-sugestoes">
          <h2 id="titulo-sugestoes" className="glossario__sugestoes-titulo">
            {t.glossario.sugestoes}
          </h2>
          <ul className="lista-chips">
            {listaSugestoes.map((nome) => (
              <li key={nome}>
                <button type="button" className="chip" onClick={() => setFiltro(nome)}>
                  {nome}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <FimDeSecao />
    </div>
  )
}
