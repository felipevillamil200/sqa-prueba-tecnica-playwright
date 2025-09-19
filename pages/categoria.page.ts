import { Page, Locator, expect } from '@playwright/test';

export class CategoriaPage {
  readonly page: Page;
  readonly productoLink: (nombreProducto: string) => Locator;

  constructor(page: Page) {
    this.page = page;
    this.productoLink = (nombreProducto: string) => this.page.getByText(nombreProducto, { exact: true });
  }

  async selectProducto(nombreProducto: string) {
    const locator = this.productoLink(nombreProducto);
    await expect(locator).toBeVisible();
    await locator.click();
  }

  async getAllProductos(): Promise<Locator[]> {
    const productos = this.page.locator('[data-testid="producto"]');
    await expect(productos.first()).toBeVisible();
    const count = await productos.count();
    const locators: Locator[] = [];
    for (let i = 0; i < count; i++) {
      locators.push(productos.nth(i));
    }
    return locators;
  }
}
