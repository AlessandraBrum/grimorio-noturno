import { NomeDoJogo } from './NomeDoJogo'
import { usePreferencias } from '../contexto/usePreferencias'

const LINKS = [
  { href: '#sobre', chave: 'sobre' },
  { href: '#apoie', chave: 'apoie' },
  { href: '#contato', chave: 'contato' },
] as const

export function Rodape() {
  const { t } = usePreferencias()

  return (
    <footer className="rodape">
      <div className="limite rodape__conteudo">
        <p>{t.rodape.luna}</p>
        <ul className="rodape__links">
          {LINKS.map(({ href, chave }, indice) => (
            <li key={href}>
              {indice > 0 && (
                <svg className="rodape__separador" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
                  <path d="M12 1.5Q15.6 8.6 21 12Q15.6 15.4 12 22.5Q8.4 15.4 3 12Q8.4 8.6 12 1.5Z" />
                </svg>
              )}
              <a href={href}>{t.abas[chave]}</a>
            </li>
          ))}
        </ul>
        <p><NomeDoJogo texto={t.rodape.aviso} /></p>
        <p className="rodape__versao">
          {t.rodape.versao} <code>{__VERSAO__}</code>
        </p>
      </div>
    </footer>
  )
}
