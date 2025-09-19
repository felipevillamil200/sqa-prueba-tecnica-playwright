// tests/e2e/cumple.spec.ts
import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { CategoriaPage } from '../../pages/categoria.page';
import { ProductoPage } from '../../pages/producto.page';
import { CarritoPage } from '../../pages/carrito.page';

test.describe('Escenario Cumpleaños', () => {
  test('Agregar y eliminar un producto de Cumpleaños', async ({ page }, testInfo) => {
    const home = new HomePage(page);
    const categoria = new CategoriaPage(page);
    const carrito = new CarritoPage(page);

    // Ir al home y a la categoría Cumpleaños
    await home.goto();
    await home.openCategoria('Cumpleaños');

    // Seleccionar el primer producto
    const productos = page.locator('[data-testid="producto"]');
    const producto = new ProductoPage(page, productos.nth(0));

    // Guardar datos antes de agregar
    const nombre = await producto.getNombre();
    const precio = await producto.getPrecio();

    // Agregar al carrito
    await producto.addToCart();

    // Ir al carrito
    await home.openCarrito();

    // Validar que aparece en el carrito
    await expect(carrito.items).toHaveCount(1);
    const nombres = await carrito.getNombres();
    expect(nombres).toContain(nombre);

    // Captura antes de eliminar
    await testInfo.attach('carrito_before', {
      body: await page.screenshot(),
      contentType: 'image/png',
    });

    // Eliminar el producto
    await carrito.items.nth(0).getByRole('button', { name: /Eliminar/i }).click();

    // Validar que está vacío
    await expect(carrito.items).toHaveCount(0);

    // Captura después de eliminar
    await testInfo.attach('carrito_after', {
      body: await page.screenshot(),
      contentType: 'image/png',
    });
  });
});
