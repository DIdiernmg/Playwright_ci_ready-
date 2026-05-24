// tests/login.spec.ts
import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons'; // <-- Importación oficial para los gráficos
import { LoginPage } from '../pages/LoginPage';
import * as userData from '../data/users.json'; // Importamos los datos


test.describe('Feature: Login con Data Driven', () => {

  test('Login exitoso usando datos externos', async ({ page }) => {

    // 📊 ALLURE RUNTIME API (Llena tus gráficos de pastel, severidad y dueño)
    await allure.displayName("Autenticación Exitosa de Usuarios");
    await allure.owner("Didier Marín");
    await allure.severity("critical");
    await allure.tags("Web interface", "Authentication", "Data-Driven");
    
    // 🏛️ Jerarquía de Comportamiento para la pestaña "Behaviors"
    await allure.epic("Plataforma E-Commerce SauceDemo");
    await allure.feature("Módulo de Seguridad");
    await allure.story("Login con Variables de Entorno Seguras");
  
   
    const loginPage = new LoginPage(page);
// 🔄 PASOS DE EJECUCIÓN (Estructuran el reporte paso a paso)
    await allure.step("1. Navegar a la página de inicio de sesión", async () => {
      await loginPage.goto();
    });
    // Usamos los datos del JSON en lugar de texto plano
   // await loginPage.login(userData.validUser.email, userData.validUser.password);

   // 1. Extraemos las credenciales del .env (Seguridad)
    // El '!' al final le dice a TS que estamos seguros de que la variable existe
    const email = process.env.USER_EMAIL!;
    const password = process.env.USER_PASSWORD!;

    // 2. Ejecutamos el login con esas variables
    await allure.step("2. Procesar Login con credenciales del entorno", async () => {
      await loginPage.login(email, password);
    });
    
    await allure.step("3. Verificar redirección a la cuenta del usuario", async () => {
      await expect(page).toHaveURL(/.*account/);
    });
  });

/*  // tests/login.spec.ts
test('Login fallido usando datos externos', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(userData.invalidUser.email, userData.invalidUser.password);
  
  // BUENA PRÁCTICA: Usar expect de Playwright directamente sobre el locator
  // Esto esperará hasta 5 segundos a que el mensaje aparezca
  await expect(loginPage.errorMessage).toHaveText(userData.invalidUser.expectedError);
});*/

});