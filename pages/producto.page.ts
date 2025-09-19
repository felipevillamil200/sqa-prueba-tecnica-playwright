import { Locator, Page, expect } from '@playwright/test';

export class ProductoPage {
  readonly page: Page;
  readonly producto: Locator;

  constructor(page: Page, producto: Locator) {
    this.page = page;
    this.producto = producto;
  }

  async addToCart() {
    const boton = this.producto.getByRole('button', { name: /Agregar al carrito/i });
    await expect(boton).toBeVisible();
    await boton.click();
  }

  async getNombre(): Promise<string> {
    const nombreEl = this.producto.locator('.nombre');
    await expect(nombreEl).toBeVisible();
    return await nombreEl.innerText();
  }

  async getPrecio(): Promise<number> {
    const precioEl = this.producto.locator('.precio');
    await expect(precioEl).toBeVisible();
    const precioText = await precioEl.innerText();
    return parseFloat(precioText);
  }
}
