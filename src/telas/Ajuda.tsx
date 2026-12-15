import { useRef, type SyntheticEvent } from 'react'
import { CartaoAutora } from '../components/CartaoAutora'
import { Icone } from '../components/Icone'
import { FimDeSecao } from '../components/SetaTopo'
import { usePreferencias } from '../contexto/usePreferencias'

export function Ajuda() {
  const { t, preferencias } = usePreferencias()
  const instalarRef = useRef<HTMLDetailsElement>(null)
  const tutorial = t.ajuda.tutorial
  const acessibilidade = t.ajuda.acessibilidade

  function fecharOsOutros(evento: SyntheticEvent<HTMLDetailsElement>) {
    const aberto = evento.currentTarget
    if (!aberto.open) return
    document.querySelectorAll<HTMLDetailsElement>('.tela details[open]').forEach((outro) => {
      if (outro !== aberto) outro.open = false
    })
  }

  function irParaInstalar() {
    const topico = instalarRef.current
    if (!topico) return
    topico.open = true
    topico.scrollIntoView({ block: 'start' })
    topico.querySelector('summary')?.focus()
  }

  return (
    <div className="tela">
      <div className="tela__topo">
        <h1 id="titulo-tela" tabIndex={-1} className="titulo-tela">
          {t.ajuda.titulo}
        </h1>
        <p className="texto-apoio">{t.ajuda.apoio}</p>
      </div>

      <section className="tutorial tutorial--destaque" aria-labelledby="titulo-acessibilidade">
        <div className="tutorial__topo">
          <h2 id="titulo-acessibilidade" className="titulo-secao">{acessibilidade.titulo}</h2>
          <p className="texto-apoio">{acessibilidade.apoio}</p>
        </div>
        <div className="sanfona">
          {acessibilidade.topicos.map((topico) => (
            <details key={topico.id} name="topicos-da-ajuda" onToggle={fecharOsOutros}>
              <summary>
                <h3 className="titulo-secao">{topico.titulo}</h3>
                <Icone nome="baixo" tamanho={20} className="sanfona__seta" />
              </summary>
              <ol className="tutorial__passos">
                {topico.passos.map((passo, indice) => (
                  <li key={passo} className="minicard">
                    <div className="minicard__texto">
                      {topico.passos.length > 1 && (
                        <p className="minicard__numero" aria-hidden="true">
                          {tutorial.passo(indice + 1, topico.passos.length)}
                        </p>
                      )}
                      <p>{passo}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>
      </section>

      <section className="tutorial" aria-labelledby="titulo-tutorial">
        <div className="tutorial__topo">
          <h2 id="titulo-tutorial" className="titulo-secao">{tutorial.titulo}</h2>
          <p className="texto-apoio">{tutorial.apoio}</p>
        </div>
        <div className="sanfona">
          {tutorial.topicos.map((topico) => (
            <details
              key={topico.id}
              name="topicos-da-ajuda"
              onToggle={fecharOsOutros}
              ref={topico.id === 'instalar' ? instalarRef : undefined}
            >
              <summary>
                <h3 className="titulo-secao">{topico.titulo}</h3>
                <Icone nome="baixo" tamanho={20} className="sanfona__seta" />
              </summary>
              <ol className="tutorial__passos">
                {topico.passos.map((passo, indice) => (
                  <li key={passo} className="minicard">
                    <img
                      className="minicard__imagem"
                      src={`/tutorial/${preferencias.idioma}/${topico.id}-${indice + 1}.webp`}
                      alt=""
                      width={390}
                      height={260}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="minicard__texto">
                      {topico.passos.length > 1 && (
                        <p className="minicard__numero" aria-hidden="true">
                          {tutorial.passo(indice + 1, topico.passos.length)}
                        </p>
                      )}
                      <p>{passo}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>
      </section>

      <div className="sanfona">
        {t.ajuda.itens.map(([titulo, texto], indice) => (
          <details name="topicos-da-ajuda" key={titulo} open={indice === 0} onToggle={fecharOsOutros}>
            <summary>
              <h2 className="titulo-secao">{titulo}</h2>
              <Icone nome="baixo" tamanho={20} className="sanfona__seta" />
            </summary>
            <p className="sanfona__conteudo">{texto}</p>
          </details>
        ))}
        <details name="topicos-da-ajuda" onToggle={fecharOsOutros}>
          <summary>
            <h2 className="titulo-secao">{t.ajuda.atualizacoes.titulo}</h2>
            <Icone nome="baixo" tamanho={20} className="sanfona__seta" />
          </summary>
          <div className="sanfona__conteudo tutorial__atualizacoes">
            <p>{t.ajuda.atualizacoes.texto}</p>
            <button type="button" className="link-acao tutorial__ir" onClick={irParaInstalar}>
              {tutorial.verInstalar}
            </button>
          </div>
        </details>
      </div>

      <CartaoAutora idTitulo="ajuda-autora" />

      <ul className="lista-links ajuda__links">
        <li><a className="botao-principal ajuda__contato" href="#contato">{t.abas.contato}</a></li>
        <li><a href="#sobre">{t.ajuda.sobreLink}</a></li>
      </ul>
      <FimDeSecao />
    </div>
  )
}
