import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  readonly errorMessage: Locator; // Definimos la propiedad

  constructor(page: Page) {
    this.page = page;
    
    // Selectores por ID (Los más estables)
    this.emailInput = page.locator('#customer_email');
    this.passwordInput = page.locator('#customer_password');
    
    // Selector por atributo para el botón
    this.loginButton = page.locator('input[value="Sign In"]');

    // Selector para el mensaje de error (común en Shopify)
    this.errorMessage = page.locator('.errors ul li');
  }

  async goto() {
    await this.page.goto('/account/login');
  }

  async login(email: string, pass: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }

  // Este es el método que recuperamos:
  async getErrorMessage() {
    // textContent() extrae el texto del elemento para que el test lo valide
    return await this.errorMessage.textContent();
  }
}