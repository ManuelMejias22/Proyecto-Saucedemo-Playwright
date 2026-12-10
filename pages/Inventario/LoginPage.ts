
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly invalidCredentials: Locator;
  readonly emailMessageRequired: Locator;
  readonly passwordMessageRequired: Locator;
  readonly lastAttemptWarning: Locator;
  readonly accountLockedMessage: Locator;
  readonly resetYourAccount: Locator;
  readonly showPasswordButton: Locator;
  readonly hidePasswordButton: Locator;
  constructor(page: Page) {
    this.page = page;

    // Locators de accesibilidad para los campos de inicio de sesión
    this.usernameInput = page.getByRole('textbox', { name: 'Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Contraseña' });
    this.loginButton = page.getByRole('button', { name: 'Iniciar Sesión' });
    this.invalidCredentials = page.getByText('Invalid credentials');
    this.emailMessageRequired = page.getByText('El email es requerido');
    this.passwordMessageRequired = page.getByText('La contraseña es requerida');
    this.lastAttemptWarning = page.getByText('Te queda 1 intento antes de que tu cuenta sea bloqueada temporalmente por seguridad');
    this.accountLockedMessage = page.getByText('Tu cuenta ha sido bloqueada temporalmente por superar el límite de intentos fallidos.');
    this.resetYourAccount = page.getByRole('link', { name: 'Restablece tu cuenta' });
    this.showPasswordButton = page.getByRole('button', { name: 'Mostrar contraseña' });
    this.hidePasswordButton = page.getByRole('button', { name: 'Ocultar contraseña' });
  }

  // Navegamos directamente a la URL de inicio de sesión de Inventario
  async goto() {
    await this.page.goto('https://nodiflow-inventario-dkce.vercel.app/auth/login');
  }

  // Realizamos el flujo completo de inicio de sesión
  async login(user: string, pass: string) {
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }
}

