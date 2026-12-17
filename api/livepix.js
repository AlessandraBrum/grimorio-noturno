const SITE = 'Grimório Noturno'
const REMETENTE = 'contato@envio.lunasoftwares.com'
const ID_VALIDO = /^[a-f\d]{24}$/i
let tokenGuardado = null

function json(status, dados = {}) {
  return Response.json(dados, { status, headers: { 'Cache-Control': 'no-store' } })
}

async function pegarToken(clienteId, segredo) {
  if (tokenGuardado && tokenGuardado.validoAte > Date.now()) return tokenGuardado.valor
  const resposta = await fetch('https://oauth.livepix.gg/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    signal: AbortSignal.timeout(15_000),
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clienteId,
      client_secret: segredo,
      scope: 'messages:read',
    }),
  })
  if (!resposta.ok) throw new Error(`LivePix recusou o token: ${resposta.status} ${await resposta.text()}`)
  const dados = await resposta.json()
  tokenGuardado = {
    valor: dados.access_token,
    validoAte: Date.now() + Math.max(0, (Number(dados.expires_in) || 0) - 60) * 1000,
  }
  return tokenGuardado.valor
}

function formatarValor(centavos, moeda) {
  if (!Number.isFinite(centavos)) return 'valor não informado'
  try {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: moeda || 'BRL' }).format(centavos / 100)
  } catch {
    return `${(centavos / 100).toFixed(2)} ${moeda ?? ''}`.trim()
  }
}

function formatarData(data) {
  const momento = new Date(data)
  if (Number.isNaN(momento.getTime())) return null
  return momento.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short' })
}

export default {
  async fetch(request) {
    if (request.method !== 'POST') return json(405)

    const clienteId = process.env.LIVEPIX_CLIENT_ID?.trim()
    const segredo = process.env.LIVEPIX_CLIENT_SECRET?.trim()
    const destino = process.env.LIVEPIX_EMAIL?.trim()
    const chave = process.env.RESEND_API_KEY?.trim()
    if (!clienteId || !segredo || !destino?.includes('@') || !chave?.startsWith('re_')) {
      console.error('Faltam variáveis: LIVEPIX_CLIENT_ID, LIVEPIX_CLIENT_SECRET, LIVEPIX_EMAIL ou RESEND_API_KEY')
      return json(503)
    }

    let evento
    try {
      evento = await request.json()
    } catch {
      return json(400)
    }

    const recurso = evento?.resource
    if (evento?.event !== 'new' || recurso?.type !== 'message') return json(200, { ignorado: true })
    if (typeof recurso.id !== 'string' || !ID_VALIDO.test(recurso.id)) return json(400)

    try {
      const token = await pegarToken(clienteId, segredo)
      const resposta = await fetch(`https://api.livepix.gg/v2/messages/${recurso.id}`, {
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(15_000),
      })
      if (resposta.status === 404) return json(200, { ignorado: true })
      if (!resposta.ok) throw new Error(`LivePix recusou a consulta: ${resposta.status} ${await resposta.text()}`)
      const { data: mensagem } = await resposta.json()

      const nome = mensagem?.username?.trim() || 'Alguém'
      const valor = formatarValor(mensagem?.amount, mensagem?.currency)
      const quando = formatarData(mensagem?.createdAt)
      const texto = mensagem?.message?.trim() || '(sem mensagem)'
      const detalhes = [
        `De: ${nome}`,
        `Valor: ${valor}`,
        quando && `Quando: ${quando}`,
        mensagem?.flagged && 'Atenção: o LivePix marcou esta mensagem para revisão.',
      ].filter(Boolean).join('\n')

      const envio = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${chave}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': `livepix/${recurso.id}`,
        },
        signal: AbortSignal.timeout(25_000),
        body: JSON.stringify({
          from: `${SITE} <${REMETENTE}>`,
          to: [destino],
          subject: `[LivePix] ${nome} apoiou com ${valor}`,
          text: `${detalhes}\n\nMensagem:\n${texto}`,
        }),
      })
      if (!envio.ok) throw new Error(`Resend recusou o envio: ${envio.status} ${await envio.text()}`)
      return json(200, { enviado: true })
    } catch (erro) {
      console.error('Falha ao avisar a mensagem do LivePix', erro)
      return json(502)
    }
  },
}
