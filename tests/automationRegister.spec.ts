import { test, expect } from '@playwright/test';
import { AutomationExerciseRegisterPage } from '../pages/AutomationExerciseRegisterPage';
import registrationData from '../data/automationExerciseData.json';

test.use({ 
  video: 'on', 
  screenshot: 'on' 
});

test.describe('Suite de Registro Seguro - Automation Exercise', () => {

  test('Debería registrar un nuevo usuario leyendo credenciales de entorno con éxito', async ({ page }) => {
    const registerPage = new AutomationExerciseRegisterPage(page);

    // 🔒 RESCATE DE CREDENCIALES SEGURAS DESDE EL .ENV
    const securePassword = process.env.AUTOMATION_PASSWORD || 'PasswordFallback2026!';

    // ⏳ GENERACIÓN DE DATA DINÁMICA CON EL TIEMPO ACTUAL
    const uniqueId = Date.now();
    const dynamicEmail = `didier.qa.${uniqueId}@ejemplo.com`;
    const dynamicName = `${registrationData.nameBase} ${uniqueId}`;

    // 🚀 PANTALLA 1: Navegación e ingreso del flujo inicial (Name + Email Address)
    await registerPage.goto();
    await registerPage.stepOneSignup(dynamicName, dynamicEmail);

    // 🔍 ASERCIÓN INTERMEDIA: Validamos que pasamos con éxito a la segunda pantalla
    await expect(page.getByText('Enter Account Information')).toBeVisible({ timeout: 5000 });

    // 📝 PANTALLA 2: Llenado enviando la data del JSON + la contraseña del .env
    await registerPage.fillFullRegistrationForm(registrationData, securePassword);

    // 🏆 ASERCIÓN FINAL: Validamos la confirmación de la creación de la cuenta
    await expect(page.locator('b')).toContainText('Account Created!');
  });

});