import { type Page } from '@playwright/test';

export class AutomationExerciseRegisterPage {
  private readonly page: Page;

  // 🎯 PANTALLA 1: Registro Inicial (Signup)
  //private readonly signupLoginLink = 'a[href="/login"]';
  private readonly signupLoginLink = 'Signup / Login';
  private readonly nameInput = 'Name';
  private readonly emailPlaceholder = 'Email Address';
  private readonly signupButton = 'Signup';

  // 🎯 PANTALLA 2: Formulario Detallado (Account Information)
  private readonly mrRadio = 'Mr.';
  private readonly mrsRadio = 'Mrs.';
  private readonly passwordInput = 'Password *';
  
  // Selectores de Address Information
  private readonly firstNameInput = 'First name *';
  private readonly lastNameInput = 'Last name *';
  private readonly companyInput = 'Company';
  private readonly address1Input = 'Address * (Street address, P.';
  private readonly address2Input = 'Address 2';
  private readonly stateInput = 'State *';
  private readonly cityInput = 'City * Zipcode *';
  private readonly mobileInput = 'Mobile Number *';
  private readonly createAccountButton = 'Create Account';

  constructor(page: Page) {
    this.page = page;
  }

  // Navegar a la página principal
  async goto() {
    await this.page.goto('https://automationexercise.com/');
  }

  // Ejecuta el Paso 1: Ingresar nombre y correo dinámico
  async stepOneSignup(name: string, dynamicEmail: string) {
    await this.page.getByRole('link', { name: this.signupLoginLink }).click();
    await this.page.getByRole('textbox', { name: this.nameInput }).fill(name);
    
    // Filtramos por el formulario de Signup para evitar confusiones con el de Login
    await this.page.locator('form').filter({ hasText: 'Signup' })
      .getByPlaceholder(this.emailPlaceholder).fill(dynamicEmail);
      
    await this.page.getByRole('button', { name: this.signupButton }).click();
  }

  // Ejecuta el Paso 2: Llenar el formulario largo de detalles utilizando el JSON y el .env
  async fillFullRegistrationForm(data: any, passwordSecura: string) {
    // 1. Selección del saludo (Radio Button)
    await this.page.getByRole('radio', { name: this.mrRadio }).check();
    
    // 2. Contraseña inyectada desde la variable de entorno 🔐
    await this.page.getByRole('textbox', { name: this.passwordInput }).fill(passwordSecura);
    
    // 3. Fecha de Nacimiento (Dropdowns nativos por ID)
    await this.page.locator('#days').selectOption(data.day);
    await this.page.locator('#months').selectOption(data.month);
    await this.page.locator('#years').selectOption(data.year);
    
    // 4. Address Information
    await this.page.getByRole('textbox', { name: this.firstNameInput }).fill(data.firstName);
    await this.page.getByRole('textbox', { name: this.lastNameInput }).fill(data.lastName);
    await this.page.getByRole('textbox', { name: this.companyInput, exact: true }).fill(data.company);
    await this.page.getByRole('textbox', { name: this.address1Input }).fill(data.address1);
    await this.page.getByRole('textbox', { name: this.address2Input }).fill(data.address2);
    
    // 5. Selección de País (Dropdown por etiqueta)
    await this.page.getByLabel('Country *').selectOption(data.country);
    
    // 6. Ubicación final y teléfono
    await this.page.getByRole('textbox', { name: this.stateInput }).fill(data.state);
    await this.page.getByRole('textbox', { name: this.cityInput }).fill(data.city);
    await this.page.locator('#zipcode').fill(data.zipcode);
    await this.page.getByRole('textbox', { name: this.mobileInput }).fill(data.mobileNumber);
    
    // 7. Botón de creación final
    await this.page.getByRole('button', { name: this.createAccountButton }).click();
  }
}