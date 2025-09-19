import { Locator, Page, expect } from '@playwright/test';

export class CarritoPage {
  readonly page: Page;
  readonly items: Locator;

  constructor(page: Page) {
    this.page = page;
    this.items = page.locator('#items li');
  }

  async getNombres(): Promise<string[]> {
    await expect(this.items.first()).toBeVisible();
    return await this.items.locator('.nombre').allInnerTexts();
  }

  async getPrecios(): Promise<number[]> {
    await expect(this.items.first()).toBeVisible();
    const precios = await this.items.locator('.precio').allInnerTexts();
    return precios.map(p => parseFloat(p));
  }

  async getSubtotal(): Promise<number> {
    const totalEl = this.page.locator('#total');
    await expect(totalEl).toBeVisible();
    const subtotalText = await totalEl.innerText();
    return parseFloat(subtotalText.replace('Total: ', ''));
  }

  async eliminarProducto(index: number) {
    const boton = this.items.nth(index).getByRole('button', { name: /Eliminar/i });
    await expect(boton).toBeVisible();
    await boton.click();
    // espera a que el item se elimine
    await expect(this.items.nth(index)).not.toBeVisible({ timeout: 3000 }).catch(() => {});
  }
}
