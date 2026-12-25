import { writeFileSync } from 'node:fs'

const CABECALHOS = { 'User-Agent': 'GrimorioNoturno/1.0', Accept: 'application/json' }
const destino = new URL('../public/cartas/phyrexiano.json', import.meta.url)

async function baixar() {
  const impressoes = []
  let endereco = 'https://api.scryfall.com/cards/search?q=lang%3Aph&unique=prints&order=set'
  while (endereco) {
    const pagina = await (await fetch(endereco, { headers: CABECALHOS })).json()
    impressoes.push(...pagina.data)
    endereco = pagina.has_more ? pagina.next_page : null
    await new Promise((resolve) => setTimeout(resolve, 120))
  }
  return impressoes
}

function colecaoImpressa(carta) {
  if (Number(carta.released_at.slice(0, 4)) < 2019) return ''
  return carta.set_type === 'promo' ? 'PRM' : carta.set.toUpperCase()
}

const cartas = (await baixar()).map((carta) => ({
  nome: carta.card_faces?.[0]?.name ?? carta.name,
  colecao: colecaoImpressa(carta),
  numero: carta.collector_number.replace(/\D/g, '').replace(/^0+/, ''),
  artista: carta.artist ?? '',
}))

writeFileSync(destino, JSON.stringify({ geradoEm: new Date().toISOString().slice(0, 10), cartas }))
console.log(`${cartas.length} impressões em phyrexiano`)
