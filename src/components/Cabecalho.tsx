import type { RefObject } from 'react'
import { usePreferencias } from '../contexto/usePreferencias'
import { useNovidades } from '../hooks/useNovidades'
import type { Tela } from '../navegacao'
import { Icone } from './Icone'
import { Navegacao } from './Navegacao'

interface Props {
  tela: Tela
  ajustesAbertos: boolean
  aoAbrirAjustes: () => void
  botaoAjustesRef: RefObject<HTMLButtonElement | null>
}

export function Cabecalho({ tela, ajustesAbertos, aoAbrirAjustes, botaoAjustesRef }: Props) {
  const { t } = usePreferencias()
  const { temNova } = useNovidades()
  const telaInicial = tela === 'buscar'
  const voltar =
    tela === 'carta'
      ? { href: '#buscar', rotulo: t.carta.voltar }
      : tela === 'camera'
        ? { href: '#buscar', rotulo: t.carta.voltar }
        : tela === 'sobre'
        ? { href: '#ajuda', rotulo: t.ajuda.voltarParaAjuda }
        : tela === 'novidades'
        ? { href: '#sobre', rotulo: t.novidades.voltarSobre }
        : null
  const tituloCelular = tela === 'carta' ? t.carta.titulo : t.abas[tela]

  return (
    <header className="cabecalho">
      <div className="limite cabecalho__linha">
        <div className={telaInicial ? 'marca' : 'marca marca--so-desktop'}>
          <img src="/favicon.svg?v=2" alt="" width={40} height={40} />
          <div>
            <p className="marca__nome">Grimório Noturno</p>
            <p className="marca__assinatura">{t.assinatura}</p>
          </div>
        </div>
        {!telaInicial && (
          <div className="cabecalho__celular">
            {voltar && (
              <a className="botao-icone" href={voltar.href} aria-label={voltar.rotulo}>
                <Icone nome="esquerda" />
              </a>
            )}
            <p className="cabecalho__titulo">{tituloCelular}</p>
          </div>
        )}
        <Navegacao tela={tela} />
        <button
          ref={botaoAjustesRef}
          type="button"
          className="botao-icone"
          aria-expanded={ajustesAbertos}
          aria-controls="painel-ajustes"
          aria-label={temNova ? t.abrirAjustesComNovidade : t.abrirAjustes}
          onClick={aoAbrirAjustes}
        >
          <span className="botao-icone__marca">
            <Icone nome="menu" />
            {temNova && <span className="ponto-novidade" aria-hidden="true" />}
          </span>
          <span className="botao-icone__rotulo" aria-hidden="true">
            {t.ajustes}
          </span>
        </button>
      </div>
    </header>
  )
}
