
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/Inventario/LoginPage';

test('TC-001-LOG | Validar el inicio de sesión con credenciales válidas', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('admin@inventario.com', 'admin123');

  await expect(page).toHaveURL('https://nodiflow-inventario-dkce.vercel.app/dashboard');
});

test('TC-002-LOG | Intentar iniciar sesión con credenciales inválidas', async ({ page }) => {
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('admin@inventario.com', '1234567890');
await expect(loginPage.invalidCredentials).toBeVisible();
});

test('TC-003-LOG  Intentar iniciar sesión con campos obligatorios en blanco (Vacíos)', async ({ page }) => {
const loginPage = new LoginPage(page);

await loginPage.goto();
await loginPage.login('', '')

await expect(loginPage.emailMessageRequired).toBeVisible();
await expect(loginPage.passwordMessageRequired).toBeVisible();
});

test('TC-004-LOG Validar el botón para alternar visibilidad de contraseña (Botón del Ojo)', async ({ page }) => {
const loginPage = new LoginPage(page);

await loginPage.goto();
await loginPage.usernameInput.fill('admin@inventario.com');
await loginPage.passwordInput.fill('admin123');

await loginPage.showPasswordButton.click();

await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');

await loginPage.hidePasswordButton.click();

await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

});

test('TC-005-LOG | Validar el comportamiento ante múltiples intentos fallidos (Seguridad)', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  for (let i = 1; i <= 4; i++) { 
  //Crea un contador que empieza en el intento let i = 1 
  //i <= 4Le indica a Playwright que repita lo que está dentro de las llaves mientras el contador sea menor o igual a
 //i++ Suma 1 al contador cada vez que termina un intento, deteniéndose automáticamente al completar el cuarto
  await loginPage.login('admin@inventario.com', '1234567890');
  }

  await expect(loginPage.lastAttemptWarning).toBeVisible();
  await loginPage.login('admin@inventario.com', '1234567890');
  await expect(loginPage.accountLockedMessage).toBeVisible();
  await expect(loginPage.resetYourAccount).toBeVisible();
});