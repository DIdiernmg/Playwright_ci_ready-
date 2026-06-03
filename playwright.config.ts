import { defineConfig, devices } from '@playwright/test';

import dotenv from 'dotenv';
import path from 'path';

// Esto lee el archivo .env y carga las variables en la memoria del sistema
dotenv.config({ path: path.resolve(__dirname, '.env') });
/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Ejecución en paralelo para ahorrar tiempo en CI */
  fullyParallel: true,
  /* Falla el build en CI si olvidaste un test.only */
  forbidOnly: !!process.env.CI,
  /* Reintentos automáticos solo en CI para manejar flakiness */
  retries: process.env.CI ? 2 : 0,
  /* Limita workers en CI para evitar sobrecarga de recursos */
  workers: process.env.CI ? 1 : undefined,

  /* Reporte HTML por defecto de Playwright MAS EL DE ALLURE */
 reporter: [
    ['html'], 
    [
      'allure-playwright', 
      { 
        outputFolder: 'allure-results', 
        detail: true,                  
        suiteTitle: true                
      }
    ]
  ],

  /* 1. TIMEOUT GLOBAL DEL TEST: Tiempo máximo que puede durar TODA la prueba */
  timeout: 60 * 1000, // 60 segundos

  expect: {
    /* 2. TIMEOUT DE ASERCIONES: Tiempo máximo que espera un 'expect' para cumplirse */
    timeout: 5000, // 5 segundos (Ideal para CI)
  },
  
  /* Configuración compartida para todos los proyectos */
  use: {
    /* URL base para evitar hardcoding en los Page Objects */
    baseURL: 'https://sauce-demo.myshopify.com',

    /* 3. TIMEOUT DE ACCIONES: Tiempo máximo para clicks, fill, type, etc. */
    actionTimeout: 10 * 1000, // 10 segundos
    
    /* Navegación: Tiempo máximo para que cargue la página completa */
    navigationTimeout: 15 * 1000, // 15 segundos

    /* Configuración pro para debugging y reportes */
    trace: 'on-first-retry',    // Genera el Trace Viewer si el test falla al primer intento
    screenshot: 'only-on-failure', // Captura de pantalla automática en fallos
    video: 'retain-on-failure',    // Graba video solo si la prueba falla
  },

  /* Configuración de navegadores */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    /* 🚫 COMENTADO TEMPORALMENTE POR PROBLEMAS DE RED
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    */
/*
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    */
  ],
});
