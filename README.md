# Playwright Automation Framework - Sauce Demo (Shopify)

Este proyecto es un framework de automatización de pruebas E2E robusto y escalable, construido con **Playwright** y **TypeScript**. Sigue las mejores prácticas de la industria, incluyendo el patrón de diseño Page Object Model (POM), pruebas dirigidas por datos (Data-Driven Testing) y ejecución en CI/CD.

## 🏗️ Arquitectura del Proyecto

El proyecto está organizado en capas para facilitar el mantenimiento y la escalabilidad:

*   **`pages/` (Page Object Model):** Contiene las clases que representan las páginas de la aplicación. Aquí se encapsulan los selectores y las interacciones lógicas (ej. `LoginPage.ts`).
*   **`tests/`:** Contiene los archivos de prueba (`.spec.ts`). Se encargan de orquestar los flujos de negocio utilizando los Page Objects.
*   **`data/`:** Almacena datos estáticos en archivos JSON (`users.json`) para realizar pruebas parametrizadas sin hardcodear valores en los tests.
*   **`.env`:** Archivo para gestionar variables de entorno y credenciales sensibles (email, contraseñas), cargadas mediante `dotenv`.
*   **`.github/workflows/`:** Configuración de la integración continua mediante GitHub Actions.

## 🚀 Configuración y Requisitos

### Requisitos Previos
*   Node.js (versión LTS recomendada).
*   NPM (viene incluido con Node.js).

### Instalación
1. Clona el repositorio.
2. Instala las dependencias del proyecto:
   ```bash
   npm install
   ```
3. Instala los navegadores necesarios de Playwright:
   ```bash
   npx playwright install
   ```

### Variables de Entorno
Crea un archivo `.env` en la raíz del proyecto basándote en las variables que utiliza el framework:
```env
USER_EMAIL=tu_usuario@ejemplo.com
USER_PASSWORD=tu_password_secreto
```

## 🛠️ Ejecución de Pruebas

El framework está configurado para ejecutarse en múltiples navegadores (Chromium, Firefox, Webkit) de forma paralela.

*   **Ejecutar todos los tests:**
    ```bash
    npx playwright test
    ```
*   **Ejecutar con interfaz gráfica (UI Mode):**
    ```bash
    npx playwright test --ui
    ```
*   **Ejecutar en un navegador específico:**
    ```bash
    npx playwright test --project=chromium
    ```
*   **Debug de tests:**
    ```bash
    npx playwright test --debug
    ```

## 📊 Reportes

El proyecto genera dos tipos de reportes tras cada ejecución:
1.  **Playwright HTML Report:** Reporte nativo detallado con pasos y capturas.
    ```bash
    npx playwright show-report
    ```
2.  **Allure Report:** Reporte visual avanzado (requiere instalación de Allure CLI).
    ```bash
    npx allure serve allure-results
    ```

## ⚙️ Configuración Avanzada (`playwright.config.ts`)
*   **Timeout Global:** 60 segundos por test.
*   **Retries:** 2 reintentos automáticos en CI.
*   **Artifacts:** Se generan capturas de pantalla y videos automáticamente en caso de fallo.
*   **BaseURL:** Centralizada para evitar URLs estáticas en los Page Objects.

## 🤖 Integración Continua (CI)
El archivo `.github/workflows/playwright.yml` permite que los tests se ejecuten automáticamente en cada `push` o `pull_request` a las ramas `main` o `master`, asegurando la estabilidad del código en todo momento.

---
*Desarrollado con ❤️ para asegurar la calidad del software.*

