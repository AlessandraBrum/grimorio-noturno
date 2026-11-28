import { useState } from 'react'
import { Icone } from '../components/Icone'
import { IconeRede } from '../components/IconeRede'
import { NomeDoJogo } from '../components/NomeDoJogo'
import { FimDeSecao } from '../components/SetaTopo'
import { usePreferencias } from '../contexto/usePreferencias'

const PORTFOLIO = 'https://alessandrabrum.com/'
const LUNA_SOFTWARES = 'https://lunasoftwares.com/'
const SUITE_LUNA = 'https://www.lunasoftwares.com/'

const LINKS_DA_AUTORA = [
  { chave: 'lunaSite', href: LUNA_SOFTWARES },
] as const

const REDES_DA_AUTORA = [
  { chave: 'instagramFome', rede: 'instagramFome', href: 'https://www.instagram.com/brumphomet/' },
  { chave: 'instagramDev', rede: 'instagramDev', href: 'https://www.instagram.com/brum.dev.ux/' },
  { chave: 'linkedin', rede: 'linkedin', href: 'https://linkedin.com/in/AlessandraBrum' },
  { chave: 'portfolio', rede: 'portfolio', href: 'https://links.alessandrabrum.com/' },
  { chave: 'github', rede: 'github', href: 'https://github.com/AlessandraBrum' },
] as const

const EMAIL_DE_CONTATO = 'ambuxedev@gmail.com'

function LinkExterno({ href, texto, aviso, className }: { href: string; texto: string; aviso: string; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {texto}
      <span className="visualmente-oculto"> {aviso}</span>
    </a>
  )
}

export function Sobre() {
  const { t, apagarDados } = usePreferencias()
  const s = t.sobre
  const [apagado, setApagado] = useState(false)

  return (
    <div className="tela">
      <div className="tela__topo">
        <h1 id="titulo-tela" tabIndex={-1} className="titulo-tela">
          {s.titulo}
        </h1>
      </div>

      <section className="sobre-suite" aria-label={s.luna}>
        <Icone nome="lua" tamanho={26} />
        <p>
          {s.suiteAntes}
          <LinkExterno href={SUITE_LUNA} texto={s.suiteLink} aviso={s.novaAba} />
          {s.suiteDepois}
        </p>
      </section>

      <section className="cartao" aria-labelledby="sobre-app">
        <h2 id="sobre-app" className="titulo-secao">{s.oQueE}</h2>
        <p><NomeDoJogo texto={s.oQueETexto} /></p>
        <a href="#contato">{t.abas.contato}</a>
      </section>

      <section className="cartao" aria-labelledby="sobre-aparelhos">
        <h2 id="sobre-aparelhos" className="titulo-secao">{s.aparelhos}</h2>
        <p>{s.aparelhosTexto}</p>
        <ul>
          {s.aparelhosItens.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="texto-apoio">
          {s.aparelhosTestes.antes}
          <a href="#contato">{s.aparelhosTestes.link}</a>
          {s.aparelhosTestes.depois}
        </p>
      </section>
      <FimDeSecao />

      <section className="cartao" aria-labelledby="sobre-privacidade">
        <h2 id="sobre-privacidade" className="titulo-secao">{s.privacidade}</h2>
        <ul>
          {s.privacidadeItens.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <LinkExterno href="https://scryfall.com/docs/privacy" texto={s.politicaScryfall} aviso={s.novaAba} />
        <p>
          <LinkExterno href="https://docs.cloud.google.com/vision/docs/data-usage" texto={s.dadosCloudVision} aviso={s.novaAba} />
        </p>
        <p>
          {s.contato}: <span className="quebra-livre">{EMAIL_DE_CONTATO}</span>
        </p>
        <div>
          <button
            type="button"
            className="botao-secundario"
            onClick={() => {
              apagarDados()
              setApagado(true)
            }}
          >
            {s.apagar}
          </button>
        </div>
        <p role="status">{apagado ? s.apagado : ''}</p>
      </section>
      <FimDeSecao />

      <section className="cartao" aria-labelledby="sobre-autora">
        <h2 id="sobre-autora" className="titulo-secao">{s.autora}</h2>
        <p>
          <LinkExterno href={PORTFOLIO} texto={s.autoraNome} aviso={s.novaAba} />
          {s.autoraTexto}
        </p>
        <ul className="redes-autora" aria-label={s.redes}>
          {REDES_DA_AUTORA.map((link) => (
            <li key={link.chave}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={`rede-autora rede-autora--${link.rede}`}>
                <IconeRede nome={link.rede} />
                <span className="visualmente-oculto">{s[link.chave]} {s.novaAba}</span>
              </a>
            </li>
          ))}
        </ul>
        <ul className="botoes-links">
          {LINKS_DA_AUTORA.filter((link) => link.href).map((link) => (
            <li key={link.chave}>
              <LinkExterno href={link.href} texto={s[link.chave]} aviso={s.novaAba} className="botao-link" />
            </li>
          ))}
        </ul>
      </section>

      <section className="cartao" aria-labelledby="sobre-aviso">
        <h2 id="sobre-aviso" className="titulo-secao">{s.aviso}</h2>
        <p><NomeDoJogo texto={t.rodape.aviso} /></p>
      </section>
      <FimDeSecao />
    </div>
  )
}
