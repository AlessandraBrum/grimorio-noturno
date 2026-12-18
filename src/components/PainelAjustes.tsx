import { useEffect, useRef } from 'react'
import { usePreferencias, type Tema } from '../contexto/usePreferencias'
import { useInstalacao } from '../hooks/useInstalacao'
import { useNovidades } from '../hooks/useNovidades'
import type { Idioma } from '../types/card'
import { Icone } from './Icone'
import { InstalarApp } from './InstalarApp'
import { Interruptor } from './Interruptor'
import { Opcoes } from './Opcoes'

export function PainelAjustes({ aoFechar }: { aoFechar: () => void }) {
  const { t, preferencias, mudar } = usePreferencias()
  const botaoFecharRef = useRef<HTMLButtonElement>(null)
  const { temNova } = useNovidades()
  const { instalado, android, abrirNoChrome } = useInstalacao()

  useEffect(() => {
    botaoFecharRef.current?.focus()
  }, [])

  useEffect(() => {
    function aoTeclar(evento: globalThis.KeyboardEvent) {
      if (evento.key === 'Escape') aoFechar()
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aoFechar])

  return (
    <>
      <button type="button" className="fundo-escuro" tabIndex={-1} aria-label={t.fecharAjustes} onClick={aoFechar} />
      <div
        id="painel-ajustes"
        className="gaveta"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-ajustes"
      >
        <div className="gaveta__topo">
          <h2 id="titulo-ajustes" className="gaveta__titulo">
            {t.ajustes}
          </h2>
          <button ref={botaoFecharRef} type="button" className="botao-icone" aria-label={t.fecharAjustes} onClick={aoFechar}>
            <Icone nome="fechar" />
          </button>
        </div>

        <div className="gaveta__corpo">
          <InstalarApp destaque />

          <Opcoes<Idioma>
            legenda={t.ajustesPainel.idioma}
            nome="idioma"
            valor={preferencias.idioma}
            opcoes={[
              { valor: 'pt', rotulo: 'Português', lang: 'pt-BR' },
              { valor: 'en', rotulo: 'English', lang: 'en' },
            ]}
            aoMudar={(idioma) => mudar('idioma', idioma)}
          />

          {instalado && android && (
            <button type="button" className="botao-secundario" onClick={abrirNoChrome}>
              {t.ajustesPainel.abrirParaTraduzir}
            </button>
          )}

          <Opcoes<Tema>
            legenda={t.ajustesPainel.tema}
            nome="tema"
            valor={preferencias.tema}
            opcoes={[
              { valor: 'escuro', rotulo: t.ajustesPainel.temas.escuro, icone: 'luaContorno' },
              { valor: 'claro', rotulo: t.ajustesPainel.temas.claro, icone: 'sol' },
              { valor: 'sistema', rotulo: t.ajustesPainel.temas.sistema, icone: 'aparelho' },
            ]}
            aoMudar={(tema) => mudar('tema', tema)}
          />

          <div className="opcoes">
            <Interruptor
              rotulo={t.player.lerSozinho}
              ligado={preferencias.lerSozinho}
              textoLigado={t.player.lerSozinhoLigado}
              textoDesligado={t.player.lerSozinhoDesligado}
              aoMudar={(ligado) => mudar('lerSozinho', ligado)}
            />
          </div>

          <div className="opcoes">
            <Interruptor
              rotulo={t.ajustesPainel.animacoes}
              ligado={preferencias.animacoes}
              textoLigado={t.ajustesPainel.ligadas}
              textoDesligado={t.ajustesPainel.desligadas}
              aoMudar={(ligado) => mudar('animacoes', ligado)}
            />
            <p className="legenda">{t.ajustesPainel.animacoesAviso}</p>
          </div>

          <nav aria-label={t.ajustesPainel.paginas}>
            <ul className="lista-links lista-links--botoes">
              <li><a className="botao-secundario" href="#leitura" onClick={aoFechar}>{t.leitura.titulo}</a></li>
              <li><a className="botao-secundario" href="#ajuda" onClick={aoFechar}>{t.ajuda.titulo}</a></li>
              <li>
                <a className="botao-secundario link-novidades" href="#novidades" onClick={aoFechar}>
                  {t.abas.novidades}
                  {temNova && <span className="selo-novidade">{t.novidades.novaNoMenu}</span>}
                </a>
              </li>
              <li><a className="botao-secundario" href="#sobre" onClick={aoFechar}>{t.abas.sobre}</a></li>
              <li><a className="botao-secundario" href="#apoie" onClick={aoFechar}>{t.abas.apoie}</a></li>
              <li><a className="botao-secundario" href="#contato" onClick={aoFechar}>{t.abas.contato}</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  )
}
