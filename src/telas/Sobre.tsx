import { useState } from 'react'
import { Icone } from '../components/Icone'
import { CartaoAutora, LinkExterno } from '../components/CartaoAutora'
import { NomeDoJogo } from '../components/NomeDoJogo'
import { FimDeSecao } from '../components/SetaTopo'
import { usePreferencias } from '../contexto/usePreferencias'

const SUITE_LUNA = 'https://www.lunasoftwares.com/'

const EMAIL_DE_CONTATO = 'ambuxedev@gmail.com'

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

      <CartaoAutora />

      <section className="cartao" aria-labelledby="sobre-app">
        <h2 id="sobre-app" className="titulo-secao">{s.oQueE}</h2>
        <p><NomeDoJogo texto={s.oQueETexto} /></p>
        <a href="#novidades">{t.novidades.linkSobre}</a>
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


      <section className="cartao" aria-labelledby="sobre-aviso">
        <h2 id="sobre-aviso" className="titulo-secao">{s.aviso}</h2>
        <p><NomeDoJogo texto={t.rodape.aviso} /></p>
      </section>
      <FimDeSecao />
    </div>
  )
}
