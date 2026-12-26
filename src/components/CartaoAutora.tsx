import { IconeRede } from './IconeRede'
import { usePreferencias } from '../contexto/usePreferencias'

const PORTFOLIO = 'https://alessandrabrum.com/'
const LUNA_SOFTWARES = 'https://lunasoftwares.com/'

const LINKS_DA_AUTORA = [
  { chave: 'lunaSite', href: LUNA_SOFTWARES },
  { chave: 'portfolioSite', href: PORTFOLIO },
  { chave: 'brumphometSite', href: 'https://brumphomet.com/' },
] as const

const REDES_DA_AUTORA = [
  { chave: 'instagramFome', rede: 'instagramFome', href: 'https://www.instagram.com/brumphomet/' },
  { chave: 'instagramDev', rede: 'instagramDev', href: 'https://www.instagram.com/brum.dev.ux/' },
  { chave: 'linkedin', rede: 'linkedin', href: 'https://linkedin.com/in/AlessandraBrum' },
  { chave: 'portfolio', rede: 'portfolio', href: 'https://links.alessandrabrum.com/' },
  { chave: 'github', rede: 'github', href: 'https://github.com/AlessandraBrum' },
] as const

export function LinkExterno({ href, texto, aviso, className }: { href: string; texto: string; aviso: string; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {texto}
      <span className="visualmente-oculto"> {aviso}</span>
    </a>
  )
}

export function CartaoAutora({ idTitulo = 'sobre-autora' }: { idTitulo?: string }) {
  const { t } = usePreferencias()
  const s = t.sobre

  return (
    <section className="cartao" aria-labelledby={idTitulo}>
      <h2 id={idTitulo} className="titulo-secao">{s.autora}</h2>
      <p>
        <LinkExterno href={PORTFOLIO} texto={s.autoraNome} aviso={s.novaAba} />
        <span translate="no">, </span>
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
  )
}
