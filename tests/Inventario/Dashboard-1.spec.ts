
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/Inventario/LoginPage';

test('TC-007-DASH | Validar la presencia de elementos visuales e información del sistema', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const Title = page.getByRole('heading', { name: 'Inventario' });
  const CardInventario = page.locator('.card-body', { hasText: 'Gestión de Inventario' });
  const CardReportes = page.locator('.card-body', { hasText: 'Reportes' });
  const CardManual = page.locator('.card-body', { hasText: 'Manual de Usuario' });
  const InfoSystem = page.getByRole('heading', { name: 'Información del Sistema' });
  const InfoUsuario = page.locator('.dashboard__info-item', { hasText: 'admin@inventario.com' });
  const InfoRole = page.locator('.dashboard__info-item', { hasText: 'STAFF' });
  const InfoVersion = page.locator('.dashboard__info-item', { hasText: '1.0.0 MVP' });

  await loginPage.goto();
  await loginPage.login('admin@inventario.com', 'admin123');

  await expect(Title).toBeVisible();
  await expect(CardInventario).toBeVisible();
  await expect(CardReportes).toBeVisible();
  await expect(CardManual).toBeVisible();
  await expect(InfoSystem).toBeVisible();
  await expect(InfoUsuario).toBeVisible();
  await expect(InfoRole).toBeVisible();
  await expect(InfoVersion).toBeVisible();
  
});

/*test('TC-007-DASH | Validar la presencia de tarjetas del sistema', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.goto();
  await loginPage.login('admin@inventario.com', 'admin123');

  const tarjetas = page.locator('.card-body');
  await expect(tarjetas.first()).toBeVisible({ timeout: 10000 });

  await expect(page.locator('.card-body', { hasText: 'Gestión de Inventario' })).toBeVisible();
  await expect(page.locator('.card-body', { hasText: 'Reportes' })).toBeVisible();
  await expect(page.locator('.card-body', { hasText: 'Manual de Usuario' })).toBeVisible();
});*/

/*test('TC-008-DASH | Prueba', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.goto();
  await loginPage.login('admin@inventario.com', 'admin123');

  const Info = page.locator('.dashboard__info-item');
 // await expect(Info.first()).toBeVisible({ timeout: 10000 });

  await expect(page.locator('.dashboard__info-item', { hasText: 'admin@inventario.com' })).toBeVisible();
  await expect(page.locator('.dashboard__info-item', { hasText: 'STAFF' })).toBeVisible();
  await expect(page.locator('.dashboard__info-item', { hasText: '1.0.0 MVP' })).toBeVisible();
});*/