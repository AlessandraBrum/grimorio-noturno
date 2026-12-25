import enderecoDoLeitor from 'tesseract.js/dist/worker.min.js?url'
import type { PSM, Worker } from 'tesseract.js'

const PASTA_DO_LEITOR = `${import.meta.env.BASE_URL}leitor`
const LETRAS_PERMITIDAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzÁÂÃÀÉÊÍÓÔÕÚÜÇáâãàéêíóôõúüç0123456789,.'’+- "

export interface LeituraDeLinha {
  texto: string
  confianca: number
}

let leitor: Promise<Worker> | null = null
let avisarProgresso: (porcentagem: number) => void = () => {}
let modos: { linha: PSM; bloco: PSM } | null = null

export function prepararLeitor(aoProgredir?: (porcentagem: number) => void) {
  if (aoProgredir) avisarProgresso = aoProgredir
  leitor ??= import('tesseract.js').then(async ({ createWorker, PSM }) => {
    modos = { linha: PSM.SINGLE_LINE, bloco: PSM.SINGLE_BLOCK }
    const tesseract = await createWorker(['eng', 'por'], 1, {
      workerPath: enderecoDoLeitor,
      workerBlobURL: false,
      corePath: PASTA_DO_LEITOR,
      langPath: PASTA_DO_LEITOR,
      logger: (mensagem) => {
        if (mensagem.status.includes('traineddata') || mensagem.status.includes('core')) {
          avisarProgresso(Math.round(mensagem.progress * 100))
        }
      },
    })
    await tesseract.setParameters({
      tessedit_pageseg_mode: PSM.SINGLE_LINE,
      tessedit_char_whitelist: LETRAS_PERMITIDAS,
    })
    return tesseract
  })
  leitor.catch(() => {
    leitor = null
  })
  return leitor
}

export async function lerBloco(imagem: HTMLCanvasElement): Promise<string[]> {
  const tesseract = await prepararLeitor()
  if (!modos) return []
  await tesseract.setParameters({ tessedit_pageseg_mode: modos.bloco })
  try {
    const { data } = await tesseract.recognize(imagem)
    return data.text.split('\n').map((linha) => linha.replace(/\s+/g, ' ').trim()).filter(Boolean)
  } finally {
    await tesseract.setParameters({ tessedit_pageseg_mode: modos.linha })
  }
}

export async function lerLinha(imagem: HTMLCanvasElement): Promise<LeituraDeLinha> {
  const tesseract = await prepararLeitor()
  const { data } = await tesseract.recognize(imagem)
  const primeira = data.text.split('\n').find((linha) => linha.trim()) ?? ''
  return { texto: primeira.replace(/\s+/g, ' ').trim(), confianca: data.confidence }
}
