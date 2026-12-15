import { useEffect, useState } from 'react'
import { LinkExterno } from '../components/CartaoAutora'
import { Icone } from '../components/Icone'
import { PlayerDeVoz } from '../components/PlayerDeVoz'
import { useLeitura } from '../hooks/useLeitura'
import { FimDeSecao } from '../components/SetaTopo'
import { usePreferencias } from '../contexto/usePreferencias'
import { esquecerBuscaPedida, verBuscaPedida } from '../navegacao'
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
  const [filtro, setFiltro] = useState(verBuscaPedida)
  const [aba, setAba] = useState<Categoria | 'todas'>('todas')
  const [filtroParado, setFiltroParado] = useState(filtro)
  const [escolhido, setEscolhido] = useState<string | null>(null)
  const [pedido, setPedido] = useState(0)
  const leitura = useLeitura()

  useEffect(() => esquecerBuscaPedida(), [])

  useEffect(() => {
    const espera = window.setTimeout(() => setFiltroParado(filtro), 800)
    return () => window.clearTimeout(espera)
  }, [filtro])

  function buscar(texto: string) {
    setFiltro(texto)
    setEscolhido(null)
  }

  function mudarAba(id: Categoria | 'todas') {
    setAba(id)
    setEscolhido(null)
  }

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

  function textoDoCartao({ termo, variacao }: Cartao) {
    const item = variacao ?? termo
    const partes = [`${item.nome[idioma]}.`]
    if (idioma === 'pt' && termo.adaptacao) partes.push(t.glossario.adaptacao(termo.adaptacao))
    partes.push(termo.definicao[idioma])
    if (variacao?.detalhe) partes.push(variacao.detalhe[idioma])
    if (variacao) partes.push(t.glossario.familia(termo.nome[idioma]))
    if (!variacao && termo.variacoes) {
      partes.push(`${t.glossario.variacoes}:`)
      termo.variacoes.forEach((outra) => partes.push(`${outra.nome[idioma]}${outra.detalhe ? `: ${outra.detalhe[idioma]}` : ''}.`))
    }
    return partes.join(' ')
  }

  function ouvir(chave: string) {
    if (chave === escolhido && leitura.estado === 'lendo') return leitura.pausar()
    if (chave === escolhido && leitura.estado === 'pausado') return leitura.continuar()
    setEscolhido(chave)
    setPedido((anterior) => anterior + 1)
  }

  const nada = principais.length === 0 && listaSugestoes.length === 0

  function rotuloDoBotao(chave: string, nome: string) {
    if (chave !== escolhido) return t.glossario.ouvir(nome)
    if (leitura.estado === 'lendo') return t.glossario.pausarTermo(nome)
    if (leitura.estado === 'pausado') return t.glossario.continuarTermo(nome)
    return t.glossario.ouvir(nome)
  }

  const cartaoEscolhido = principais.find((cartao) => cartao.chave === escolhido)
  const esperandoDigitar = filtro !== filtroParado
  const textoParaLer = cartaoEscolhido
    ? textoDoCartao(cartaoEscolhido)
    : esperandoDigitar
      ? ''
      : nada
        ? t.glossario.nenhum
        : [procurado ? '' : `${t.glossario.abas[aba]}.`, ...principais.map(textoDoCartao)].filter(Boolean).join(' ')

  return (
    <div className="tela">
      <div className="tela__topo">
        <h1 id="titulo-tela" tabIndex={-1} className="titulo-tela">
          {t.glossario.titulo}
        </h1>
        <p className="texto-apoio">{t.glossario.apoio}</p>
        <LinkExterno href="https://magic.wizards.com/en/rules" texto={t.glossario.regrasOficiais} aviso={t.sobre.novaAba} />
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
          onChange={(evento) => buscar(evento.target.value)}
        />
      </div>

      <div className="faces__botoes glossario__abas" role="group" aria-label={t.glossario.mostrar}>
        {ABAS.map((id) => (
          <button key={id} type="button" className="faces__botao" aria-pressed={aba === id} onClick={() => mudarAba(id)}>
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
              <dt className="termo__cabeca">
                <span className="termo__nome">
                  {(variacao ?? termo).nome[idioma]}{' '}
                  {idioma === 'pt' && (variacao ?? termo).original !== (variacao ?? termo).nome.pt && (
                    <span lang="en" className="termo__original" aria-hidden="true">
                      {(variacao ?? termo).original}
                    </span>
                  )}
                </span>
                <button
                  type="button"
                  className="botao-redondo termo__ouvir"
                  aria-label={rotuloDoBotao(chave, (variacao ?? termo).nome[idioma])}
                  title={rotuloDoBotao(chave, (variacao ?? termo).nome[idioma])}
                  onClick={() => ouvir(chave)}
                >
                  <Icone nome={chave === escolhido && leitura.estado === 'lendo' ? 'pausar' : 'tocar'} tamanho={20} />
                </button>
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
                          <span lang="en" className="termo__original" aria-hidden="true">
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
                <button type="button" className="chip" onClick={() => buscar(nome)}>
                  {nome}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="carta__player glossario__player">
        <PlayerDeVoz texto={textoParaLer} idiomaDaFala={idioma === 'pt' ? 'pt-BR' : 'en'} pedido={pedido} leituraExterna={leitura} automatico={Boolean(procurado)} />
      </div>
      <FimDeSecao />
    </div>
  )
}
