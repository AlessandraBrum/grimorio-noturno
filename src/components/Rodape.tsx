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
            <svg className="rodape__separador" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
              <path d="M12 1.5Q15.6 8.6 21 12Q15.6 15.4 12 22.5Q8.4 15.4 3 12Q8.4 8.6 12 1.5Z" />
            </svg>
            <a href="#apoie">{t.abas.apoie}</a>
            <svg className="rodape__separador" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
              <path d="M12 1.5Q15.6 8.6 21 12Q15.6 15.4 12 22.5Q8.4 15.4 3 12Q8.4 8.6 12 1.5Z" />
            </svg>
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
