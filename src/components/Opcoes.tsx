import { Icone, type NomeIcone } from './Icone'

interface Props<T extends string> {
  legenda: string
  nome: string
  valor: T
  opcoes: Array<{ valor: T; rotulo: string; lang?: string; icone?: NomeIcone }>
  aoMudar: (valor: T) => void
}

export function Opcoes<T extends string>({ legenda, nome, valor, opcoes, aoMudar }: Props<T>) {
  return (
    <fieldset className="opcoes">
      <legend className="opcoes__legenda">{legenda}</legend>
      <div className="opcoes__grade">
        {opcoes.map((opcao) => (
          <label key={opcao.valor} className="opcao">
            <input
              type="radio"
              name={nome}
              value={opcao.valor}
              aria-label={opcao.rotulo}
              lang={opcao.lang}
              checked={valor === opcao.valor}
              onChange={() => aoMudar(opcao.valor)}
            />
            <span className="opcao__caixa" lang={opcao.lang} aria-hidden="true">
              <span className="opcao__marca">
                <Icone nome="check" tamanho={16} />
              </span>
              {opcao.icone && <Icone nome={opcao.icone} tamanho={20} className="opcao__icone" />}
              {opcao.rotulo}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
