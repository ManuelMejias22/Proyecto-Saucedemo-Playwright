
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/Inventario/LoginPage';
import { DashboardPage } from '../../pages/Inventario/DashboardPage';

test('TC-007-DASH | Validar la presencia de elementos visuales e información del sistema', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login('admin@inventario.com', 'admin123');

    await dashboardPage.elementVisibles();
});

test('TC-008-DASH | Validar la navegación a la sección de Inventario mediante tarjeta de acceso rápido', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login('admin@inventario.com', 'admin123');

    await dashboardPage.inventoryCard.click();
    await expect(dashboardPage.elementVisibles)
});

test( 'TC-009-DASH |Validar la navegación a la sección Inventario mediante el acceso del menú lateral', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await dashboardPage.inventoryMenuCard.click();
    await expect(dashboardPage.elementVisibles);

});