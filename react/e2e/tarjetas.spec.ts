import { expect, test } from '@playwright/test'

test('HU-1 cada partido se ve en una tarjeta con fecha, equipos y goles', async ({ page }) => {
  await page.goto('/')
  const tarjetas = page.getByRole('region', { name: 'Partidos' }).getByRole('article')

  await expect(tarjetas).toHaveCount(12)
  await expect(tarjetas.first()).toContainText('Fecha 1')
  await expect(tarjetas.first()).toContainText('Camba Cuá FC')
  await expect(tarjetas.first()).toContainText('1 : 2')
})

test('HU-2 se nota el ganador: River gana su partido de la fecha 1', async ({ page }) => {
  await page.goto('/')
  const tarjetaRiver = page.getByRole('article').filter({ hasText: 'River Plate' }).first()

  await expect(tarjetaRiver.locator('strong')).toHaveText('River Plate')
  await expect(tarjetaRiver.getByText('Ganador')).toBeVisible()
})
