import { conferirAcessibilidade } from './apoio/acessibilidade'
import { simularVoz } from './apoio/entradas-falsas'
import { expect, test } from './apoio/scryfall-falso'

test.describe('Carta dupla face', () => {
  test('o nome do verso abre a carta no verso, com as duas faces ligadas', async ({ page }) => {
    await page.goto('/')
    const campo = page.getByRole('combobox', { name: 'Nome da carta' })
    await campo.fill('Avacyn, the Purifier')
    await campo.press('Enter')

    await expect(page.getByRole('heading', { level: 1, name: 'Avacyn, the Purifier' })).toBeVisible()
    await expect(page.getByText('Dupla face - Transforma')).toBeVisible()
    await expect(page.getByRole('button', { name: /Verso/ })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByText('O mesmo da frente: 3 genéricos e 2 brancos (5 no total)')).toBeVisible()
    await expect(page.getByText('branco e vermelho')).toBeVisible()
    await expect(page.getByRole('img', { name: 'Imagem da carta Avacyn, the Purifier' })).toHaveAttribute('src', /verso/)
    await expect(page).toHaveTitle(/Avacyn, the Purifier/)

    await page.getByRole('button', { name: 'Virar a carta para Archangel Avacyn' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Archangel Avacyn' })).toBeVisible()
    await expect(page.getByRole('button', { name: /Frente/ })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByText('3 genéricos e 2 brancos (5 no total)', { exact: true })).toBeVisible()
    await conferirAcessibilidade(page)
  })

  test('o nome falado da frente abre a carta na frente', async ({ page }) => {
    await simularVoz(page, ['archangel avacyn'])
    await page.goto('/')
    await page.getByRole('button', { name: 'Falar o nome' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Archangel Avacyn' })).toBeVisible()
    await expect(page.getByRole('button', { name: /Frente/ })).toHaveAttribute('aria-pressed', 'true')
  })
})

test.describe('Buscar outra carta pela tela da carta', () => {
  test('o botão leva de volta para a busca', async ({ page }) => {
    await page.goto('/')
    const campo = page.getByRole('combobox', { name: 'Nome da carta' })
    await campo.fill('Midnight Owl')
    await campo.press('Enter')
    await expect(page.getByRole('heading', { level: 1, name: 'Midnight Owl' })).toBeVisible()
    await page.getByRole('link', { name: 'Buscar outra carta' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Qual carta você quer entender?' })).toBeVisible()
  })
})
