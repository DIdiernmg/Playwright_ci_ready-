/*
import { Page } from '@playwright/test';

export class UIActions {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    //Escribe texto en un input utilizando la API estándar de Locators con espera dinámica.
     
    
    async fillInput(selector: string, text: string): Promise<void> {
        const locator = this.page.locator(selector); // 👈 Estándar
        await locator.waitFor({ state: 'visible', timeout: 5000 });
        await locator.fill(text);
    }

    //Hace clic en un botón utilizando la API estándar de Locators con espera dinámica.
     
    async clickButton(selector: string): Promise<void> {
        const locator = this.page.locator(selector); // 👈 Estándar igual
        await locator.waitFor({ state: 'attached', timeout: 5000 });
        await locator.click();
    }
}*/

import { type Page, type Locator } from '@playwright/test';

export class UIActions {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * 👑 MÉTODO EVOLUCIONADO: Recibe un string CSS tradicional O un Locator de Playwright (como getByRole)
   */
  private resolveLocator(element: string | Locator): Locator {
    // Si ya es un Locator (ej: page.getByRole), lo devuelve tal cual.
    // Si es un string (ej: '#id'), genera el locator tradicional.
    return typeof element === 'string' ? this.page.locator(element) : element;
  }

  /**
   * Escribe texto con espera dinámica integrada, soportando cualquier selector.
   */
  async fillInput(element: string | Locator, text: string): Promise<void> {
    const locator = this.resolveLocator(element);
    await locator.waitFor({ state: 'visible', timeout: 5000 });
    await locator.fill(text);
  }

  /**
   * Hace clic con espera dinámica integrada, soportando cualquier selector.
   */
  async clickButton(element: string | Locator): Promise<void> {
    const locator = this.resolveLocator(element);
    await locator.waitFor({ state: 'attached', timeout: 5000 });
    await locator.click();
  }
}