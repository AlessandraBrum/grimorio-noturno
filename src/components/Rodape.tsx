import { NomeDoJogo } from './NomeDoJogo'
import { usePreferencias } from '../contexto/usePreferencias'

export function Rodape() {
  const { t } = usePreferencias()

  return (
    <footer className="rodape">
      <div className="limite rodape__conteudo">
        <p>
          {t.rodape.luna}
          <span className="rodape__links">
            <a href="#sobre">{t.abas.sobre}</a>
            <span className="rodape__separador" aria-hidden="true">|</span>
            <a href="#apoie">{t.abas.apoie}</a>
            <span className="rodape__separador" aria-hidden="true">|</span>
            <a href="#contato">{t.abas.contato}</a>
          </span>
        </p>
        <p><NomeDoJogo texto={t.rodape.aviso} /></p>
        <p className="rodape__versao">
          {t.rodape.versao} <code>{__VERSAO__}</code>
        </p>
      </div>
    </footer>
  )
}
