import { useEffect, useRef, useState } from 'react'
import { Icone } from '../components/Icone'
import { PlayerDeVoz } from '../components/PlayerDeVoz'
import { FimDeSecao } from '../components/SetaTopo'
import { usePreferencias } from '../contexto/usePreferencias'
import { termosDaCarta } from '../data/glossario'
import { CONTATO } from '../i18n/contato'
import { TEXTOS } from '../i18n/textos'
import type { Card, FaceDaCarta } from '../types/card'
import { coresEmPalavras, custoEmPalavras } from '../utils/custoDeMana'

interface Props {
  carta: Card
  aoReportar: () => void
}

function facesDa(carta: Card): FaceDaCarta[] {
  return carta.faces?.length ? carta.faces : [carta]
}

export function Carta({ carta, aoReportar }: Props) {
  const { t, preferencias } = usePreferencias()
  const idioma = preferencias.idioma
  const faces = facesDa(carta)
  const variasFaces = faces.length > 1
  const [indiceAtual, setIndiceAtual] = useState(Math.min(carta.faceInicial ?? 0, faces.length - 1))
  const face = faces[indiceAtual]
  const proxima = (indiceAtual + 1) % faces.length
  const faceMostrada = useRef(indiceAtual)

  useEffect(() => {
    if (faceMostrada.current === indiceAtual) return
    faceMostrada.current = indiceAtual
    document.getElementById('titulo-tela')?.focus()
  }, [indiceAtual])
  const emPortugues = carta.lang === 'pt'
  const textosDaCarta = TEXTOS[carta.lang].carta
  const langDaCarta = emPortugues ? 'pt-BR' : 'en'

  const nomeDe = (parte: FaceDaCarta) => parte.printedName ?? parte.name
  const langDoNomeDe = (parte: FaceDaCarta) => (parte.printedName ? langDaCarta : 'en')
  const tipoDe = (parte: FaceDaCarta) => parte.printedTypeLine ?? parte.typeLine
  const textoDe = (parte: FaceDaCarta) => (emPortugues ? parte.printedText : parte.oracleText) || textosDaCarta.semTexto
  const rotuloDe = (indice: number, textos = t.carta) =>
    carta.duplaFace ? (indice === 0 ? textos.frente : textos.verso) : textos.parte(indice + 1)
  const usaCustoDaFrente = (indice: number) => carta.duplaFace === true && indice > 0 && !faces[indice].manaCost && !!faces[0].manaCost
  const temForca = (parte: FaceDaCarta) => parte.power !== undefined && parte.toughness !== undefined

  const nome = nomeDe(face)
  const tipo = tipoDe(face)
  const texto = textoDe(face)
  const custoDaFace = usaCustoDaFrente(indiceAtual) ? faces[0].manaCost : face.manaCost
  const custo = (usaCustoDaFrente(indiceAtual) ? `${t.carta.custoDaFrente}: ` : '') + custoEmPalavras(custoDaFace, idioma)
  const termos = termosDaCarta(carta.keywords)
  const simbolos = custoDaFace.match(/\{[^}]+\}/g)?.map((s) => s.slice(1, -1)) ?? []
  const imagem = face.imageUrl ?? carta.imageUrl

  const lerFace = (parte: FaceDaCarta, indice: number) => [
    variasFaces && !carta.duplaFace ? `${rotuloDe(indice, textosDaCarta)}: ${nomeDe(parte)}` : nomeDe(parte),
    tipoDe(parte),
    `${textosDaCarta.custo}: ${usaCustoDaFrente(indice) ? textosDaCarta.custoDaFrente : custoEmPalavras(parte.manaCost, carta.lang)}`,
    textoDe(parte),
    temForca(parte) ? textosDaCarta.forca(parte.power!, parte.toughness!) : '',
  ]

  const textoParaLer = [
    carta.adaptada ? textosDaCarta.adaptadaFalada : '',
    ...(carta.duplaFace ? lerFace(face, indiceAtual) : faces.flatMap(lerFace)),
    carta.duplaFace ? textosDaCarta.viraFalado : variasFaces ? textosDaCarta.variasPartesFalada : '',
    variasFaces && carta.cores ? `${textosDaCarta.cores}: ${coresEmPalavras(carta.cores, carta.lang)}` : '',
  ]
    .filter(Boolean)
    .join('. ')

  return (
    <div className="tela">
      <a href="#buscar" className="link-voltar">
        <Icone nome="esquerda" tamanho={18} />
        {t.carta.voltar}
      </a>

      <div className="carta">
        <div className="carta__cabeca">
          <h1 id="titulo-tela" tabIndex={-1} className="carta__nome" lang={langDoNomeDe(face)}>
            {nome}
          </h1>
          <p className="texto-apoio" lang={langDaCarta}>
            {tipo}
          </p>
        </div>

        <figure className="carta__figura">
          {imagem && (
            <div className="carta__moldura">
              <img key={imagem} className="carta__imagem" src={imagem} alt={t.carta.imagem(nome)} />
              {carta.duplaFace && (
                <button
                  type="button"
                  className="carta__virar"
                  aria-label={t.carta.virar(nomeDe(faces[proxima]))}
                  title={t.carta.virar(nomeDe(faces[proxima]))}
                  onClick={() => setIndiceAtual(proxima)}
                >
                  <Icone nome="transformar" tamanho={26} />
                </button>
              )}
            </div>
          )}
          <figcaption className="legenda">
            {t.carta.ilustracao}: {carta.artist} · ™ &amp; © Wizards of the Coast
          </figcaption>
        </figure>

        <div className="carta__player">
          <PlayerDeVoz texto={textoParaLer} idiomaDaFala={langDaCarta} />
        </div>

        <div className="carta__texto">
          {idioma === 'pt' && !emPortugues && (
            <p className="aviso" role="note">
              <Icone nome="lua" tamanho={20} />
              <span>{t.carta.emIngles}</span>
            </p>
          )}
          {idioma === 'pt' && carta.adaptada && (
            <p className="aviso" role="note">
              <Icone nome="lua" tamanho={20} />
              <span>{t.carta.adaptada}</span>
            </p>
          )}

          <section className="ficha" aria-labelledby="titulo-versao-texto">
            <h2 id="titulo-versao-texto" className="ficha__titulo">
              {variasFaces ? `${t.carta.versaoTexto}: ${rotuloDe(indiceAtual).toLowerCase()}` : t.carta.versaoTexto}
            </h2>
            <dl className="ficha__lista">
              <div className="ficha__linha">
                <dt className="ficha__termo">{t.carta.custo}</dt>
                <dd className="ficha__valor ficha__custo">
                  <span>{custo}</span>
                  {simbolos.length > 0 && (
                    <span className="simbolos" aria-hidden="true">
                      {simbolos.map((simbolo, indice) => (
                        <img
                          key={indice}
                          className="simbolos__item"
                          src={`https://svgs.scryfall.io/card-symbols/${encodeURIComponent(simbolo.replace('/', ''))}.svg`}
                          alt=""
                          width={24}
                          height={24}
                        />
                      ))}
                    </span>
                  )}
                </dd>
              </div>
              <div className="ficha__linha">
                <dt className="ficha__termo">{t.carta.efeito}</dt>
                <dd className="ficha__valor" lang={langDaCarta}>
                  {texto}
                </dd>
              </div>
              {temForca(face) && (
                <div className="ficha__linha">
                  <dt className="ficha__termo">{t.carta.forcaRotulo}</dt>
                  <dd className="ficha__valor">
                    <span aria-hidden="true">{face.power}/{face.toughness}</span>
                    <span className="visualmente-oculto">{t.carta.forca(face.power!, face.toughness!)}</span>
                  </dd>
                </div>
              )}
              {variasFaces && carta.cores && (
                <div className="ficha__linha">
                  <dt className="ficha__termo">{t.carta.cores}</dt>
                  <dd className="ficha__valor">{coresEmPalavras(carta.cores, idioma)}</dd>
                </div>
              )}
              {termos.length > 0 && (
                <div className="ficha__linha">
                  <dt className="ficha__termo">{t.carta.termos}</dt>
                  <dd className="ficha__chips">
                    <ul className="lista-chips">
                      {termos.map((termo) => (
                        <li key={termo.id}>
                          <a className="chip" href={`#glossario`}>
                            {t.carta.oQueE(termo.nome[idioma])}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
              <div className="ficha__linha">
                <dt className="ficha__termo">{t.carta.colecao}</dt>
                <dd className="ficha__valor">
                  {carta.setName} · {carta.rarity}
                </dd>
              </div>
            </dl>
          </section>

            {variasFaces && (
              <div className="faces">
                <p className="faces__aviso">
                  {carta.duplaFace ? t.carta.duplaFace : t.carta.variasPartes}
                </p>
                <div className="faces__botoes" role="group" aria-label={t.carta.faces}>
                  {faces.map((parte, indice) => (
                    <button
                      key={parte.name}
                      type="button"
                      className="faces__botao"
                      aria-pressed={indice === indiceAtual}
                      onClick={() => setIndiceAtual(indice)}
                    >
                      <span className="faces__rotulo">{rotuloDe(indice)}</span>
                      <span className="faces__nome" lang={langDoNomeDe(parte)}>{nomeDe(parte)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

          <button type="button" className="botao-secundario" onClick={aoReportar}>{CONTATO[idioma].relatar}</button>
          <a href="#leitura">{t.carta.ajustarLeitura}</a>
          <a href="#buscar" className="botao-principal">
            <Icone nome="buscar" tamanho={20} />
            {t.carta.outraBusca}
          </a>
        </div>
      </div>

      <FimDeSecao />
    </div>
  )
}
