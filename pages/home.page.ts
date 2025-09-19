import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('http://localhost:3000');
    await expect(this.page.getByTestId('nav-home')).toBeVisible();
  }

  async openCategoria(nombre: string) {
    const testIds: Record<string, string> = {
      Amor: 'nav-amor',
      'Cumpleaños': 'nav-cumple'
    };
    const locator = this.page.getByTestId(testIds[nombre]);
    await expect(locator).toBeVisible();
    await locator.click();
  }

  async openCarrito() {
    const locator = this.page.getByTestId('nav-carrito');
    await expect(locator).toBeVisible();
    await locator.click();
  }
}
