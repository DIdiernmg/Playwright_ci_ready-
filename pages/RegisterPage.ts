import { type Page } from '@playwright/test';
import { UIActions } from '../helpers/uiActions';

export class RegisterPage {
  private readonly page: Page;
  private uiActions: UIActions;

  // 🎯 Selectores extraídos de tu captura de Shopify
  private readonly firstNameInput = 'input[name="customer[first_name]"]';
  private readonly lastNameInput = 'input[name="customer[last_name]"]';
  private readonly emailInput = 'input[name="customer[email]"]';
  private readonly passwordInput = 'input[name="customer[password]"]';
  private readonly createButtonSelector = 'input[value="Create"], button:has-text("Create")';

  constructor(page: Page) {
    this.page = page;
    this.uiActions = new UIActions(page);
  }

  // Método limpio para navegar
  async goto() {
    await this.page.goto('/account/register');
  }

  // Lógica de negocio reutilizando los métodos fillInput y clickButton de tu uiActions
  async registerUser(firstName: string, lastName: string, email: string, pass: string) {
    await this.uiActions.fillInput(this.firstNameInput, firstName);
    await this.uiActions.fillInput(this.lastNameInput, lastName);
    await this.uiActions.fillInput(this.emailInput, email);
    await this.uiActions.fillInput(this.passwordInput, pass);
    await this.uiActions.clickButton(this.createButtonSelector);
  }
}