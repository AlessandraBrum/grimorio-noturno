import { LinkExterno } from '../components/CartaoAutora'
import { FimDeSecao } from '../components/SetaTopo'
import { usePreferencias } from '../contexto/usePreferencias'

const LIVEPIX = 'https://livepix.gg/brumphomet'
const STREAMLABS = 'https://streamlabs.com/brumphomet/tip'
const LINKEDIN = 'https://linkedin.com/in/AlessandraBrum'

export function Apoie() {
  const { t } = usePreferencias()
  const a = t.apoie

  return (
    <div className="tela">
      <div className="tela__topo">
        <h1 id="titulo-tela" tabIndex={-1} className="titulo-tela">
          {a.titulo}
        </h1>
        <p className="texto-apoio">{a.apoio}</p>
      </div>

      <section className="cartao" aria-labelledby="apoie-como">
        <h2 id="apoie-como" className="titulo-secao">{a.porque}</h2>
        <p>
          {a.textoAntes}
          <LinkExterno href={LINKEDIN} texto={a.textoLink} aviso={a.linkedin} />
          {a.textoDepois}
        </p>
      </section>

      <section className="cartao" aria-labelledby="apoie-brasil">
        <h2 id="apoie-brasil" className="titulo-secao">{a.brasil.titulo}</h2>
        <p>{a.brasil.texto}</p>
        <LinkExterno href={LIVEPIX} texto={a.brasil.botao} aviso={t.sobre.novaAba} className="botao-principal apoie__doar" />
      </section>

      <section className="cartao" aria-labelledby="apoie-exterior">
        <h2 id="apoie-exterior" className="titulo-secao">{a.exterior.titulo}</h2>
        <p>{a.exterior.texto}</p>
        <LinkExterno href={STREAMLABS} texto={a.exterior.botao} aviso={t.sobre.novaAba} className="botao-principal apoie__doar" />
      </section>

      <FimDeSecao />
    </div>
  )
}
