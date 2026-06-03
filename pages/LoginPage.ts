/*import { type Locator, type Page } from '@playwright/test';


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
}*/

import { type Locator, type Page } from '@playwright/test';
import { UIActions } from '../helpers/uiActions'; // 👈 1. Importamos tu helper de interacciones

export class LoginPage {
  private readonly page: Page;
  private uiActions: UIActions; // 👈 2. Declaramos la propiedad para el helper

  // 3. Convertimos los inputs y el botón en strings limpios para el Helper
  private readonly emailSelector = '#customer_email';
  private readonly passwordSelector = '#customer_password';
  private readonly loginButtonSelector = 'input[value="Sign In"]';

  // 4. El mensaje de error se queda como Locator nativo para las aserciones
  readonly errorMessage: Locator; 

  constructor(page: Page) {
    this.page = page;
    this.uiActions = new UIActions(page); // 👈 5. Inicializamos el helper pasándole la page
    
    // Tu localizador nativo original para Shopify
    this.errorMessage = page.locator('.errors ul li');
  }

  async goto() {
    await this.page.goto('/account/login');
  }

  // 6. Mantenemos el nombre original "login" para no alterar tus archivos .spec.ts
  async login(email: string, pass: string) {
    // Reemplazamos las acciones crudas por tus envoltorios seguros con esperas dinámicas
    await this.uiActions.fillInput(this.emailSelector, email);
    await this.uiActions.fillInput(this.passwordSelector, pass);
    await this.uiActions.clickButton(this.loginButtonSelector);
  }

  // 7. Mantenemos intacto tu método de extracción de error
  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }
}