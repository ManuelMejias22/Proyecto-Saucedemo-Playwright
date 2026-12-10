
import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
    readonly page : Page;
    readonly title : Locator;
    readonly inventoryCard : Locator;
    readonly reportCard : Locator;
    readonly manualCard : Locator;
    readonly systemInfo : Locator;
    readonly userInfo : Locator;
    readonly roleInfo : Locator;
    readonly versionInfo : Locator;
    readonly inventoryMenuCard : Locator;

    constructor(page: Page) {
    this.page = page;

    this.title = page.getByRole('heading', { name: 'Inventario' });
    this.inventoryCard = page.locator('.card-body', { hasText: 'Gestión de Inventario' });
    this.reportCard = page.locator('.card-body', { hasText: 'Reportes' });
    this.manualCard = page.locator('.card-body', { hasText: 'Manual de Usuario' });
    this.systemInfo = page.getByRole('heading', { name: 'Información del Sistema' });
    this.userInfo = page.locator('.dashboard__info-item', { hasText: 'admin@inventario.com' });
    this.roleInfo = page.locator('.dashboard__info-item', { hasText: 'STAFF' });
    this.versionInfo = page.locator('.dashboard__info-item', { hasText: '1.0.0 MVP' });
    this.inventoryMenuCard = page.locator('a[href="/inventory"]');
    //page.locator('a[href="/inventory"]').first();
    //page.locator('a[href="/inventory"]');
    //page.locator('a.main-layout__nav-item', { hasText: '📦 Inventario' });
    //page.getByRole('link',{ name: 'Inventario'})
   //page.locator('.main-layout__nav-item');
}
    async elementVisibles() {
    await expect(this.title).toBeVisible();
    await expect(this.inventoryCard).toBeVisible();
    await expect(this.reportCard).toBeVisible();
    await expect(this.manualCard).toBeVisible();
    await expect(this.systemInfo).toBeVisible();
    await expect(this.userInfo).toBeVisible();
    await expect(this.roleInfo).toBeVisible();
    await expect(this.versionInfo).toBeVisible();
  
}
}


