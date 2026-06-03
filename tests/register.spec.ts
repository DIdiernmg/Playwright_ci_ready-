import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Módulo de Registro e Inicio de Sesión - E2E Shopify', () => {

  test('Debería registrar un usuario de forma dinámica y validar el acceso correcto', async ({ page }) => {
    const registerPage = new RegisterPage(page);
    const loginPage = new LoginPage(page);

    // 🚀 Definimos los datos fijos directo aquí + el correo dinámico con timestamp
    const uniqueId = Date.now();
    const firstName = 'Didier QA';
    const lastName = 'Marín';
    const passwordBase = 'ShopifySecure2026!';
    const emailDinamico = `didier.qa.${uniqueId}@test.com`;

    // --- FASE 1: REGISTRO DE USUARIO ---
    await registerPage.goto();
    
    // Le pasamos las variables locales que acabamos de definir arriba
    await registerPage.registerUser(firstName, lastName, emailDinamico, passwordBase);
    // sea grega la espera para ver si no muestra el captcha , ojo no funciono
    await page.waitForTimeout(7000);
    // --- FASE 2: LOGIN CON EL NUEVO USUARIO ---
    await loginPage.goto();
    await loginPage.login(emailDinamico, passwordBase);

    // --- FASE 3: ASERCIONES SENIOR ---
    // 1. Validamos la estructura de la página usando el Heading semántico
    await expect(
      page.getByRole('heading', { name: 'Account Details and Order History' })
    ).toBeVisible({ timeout: 8000 });

    // 2. Validamos que el contenedor de nombre de cliente refleje los datos locales
    await expect(loginPage.customerName).toHaveText(`${firstName} ${lastName}`);
  });

});