const INSTAGRAM = (
  <>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
  </>
)

const CARTA = (
  <>
    <rect x="5" y="2.5" width="14" height="19" rx="2.5" />
    <path d="M12 7.5l1.6 3.1 3.1.4-2.3 2.1.6 3.1-3-1.6-3 1.6.6-3.1-2.3-2.1 3.1-.4z" fill="currentColor" stroke="none" />
  </>
)

const PENA = (
  <>
    <path d="M12 2l6 8-6 12-6-12z" />
    <circle cx="12" cy="11" r="1.6" fill="currentColor" />
  </>
)

type NomeRede = 'instagramFome' | 'instagramDev' | 'linkedin' | 'portfolio' | 'github'

function Svg({ children, tamanho, preenchido = false, traco = 2.2 }: { children: React.ReactNode; tamanho: number; preenchido?: boolean; traco?: number }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill={preenchido ? 'currentColor' : 'none'}
      stroke={preenchido ? 'none' : 'currentColor'}
      strokeWidth={traco}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

export function IconeRede({ nome }: { nome: NomeRede }) {
  if (nome === 'instagramFome' || nome === 'instagramDev') {
    return (
      <>
        <Svg tamanho={28}>{INSTAGRAM}</Svg>
        <span className="rede-autora__selo">
          <Svg tamanho={14} traco={2.6}>{nome === 'instagramFome' ? CARTA : PENA}</Svg>
        </span>
      </>
    )
  }
  if (nome === 'linkedin') {
    return (
      <Svg tamanho={26} preenchido>
        <rect x="3" y="9" width="4" height="12" rx="1" />
        <circle cx="5" cy="5" r="2.3" />
        <path d="M10 9h3.8v1.8c.6-1.1 2-2.1 4-2.1 3 0 4.2 1.9 4.2 5V21h-4v-6.3c0-1.6-.5-2.7-2-2.7s-2.1 1.2-2.1 2.7V21H10z" />
      </Svg>
    )
  }
  if (nome === 'portfolio') {
    return (
      <Svg tamanho={28} traco={2.6}>
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15" />
      </Svg>
    )
  }
  return (
    <Svg tamanho={28} preenchido>
      <path d="M12 1.8a10.2 10.2 0 0 0-3.2 19.9c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.3-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1a9.6 9.6 0 0 1 5.1 0c1.9-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10.2 10.2 0 0 0 12 1.8z" />
    </Svg>
  )
}
