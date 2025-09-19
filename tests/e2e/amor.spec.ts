// tests/e2e/amor.spec.ts
import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { CategoriaPage } from '../../pages/categoria.page';
import { ProductoPage } from '../../pages/producto.page';
import { CarritoPage } from '../../pages/carrito.page';

test.describe('Escenario Amor', () => {
  test('Agregar dos productos de Amor al carrito', async ({ page }) => {
    const home = new HomePage(page);
    const categoria = new CategoriaPage(page);
    const carrito = new CarritoPage(page);

    // Ir al home y a la categoría Amor
    await home.goto();
    await home.openCategoria('Amor');

    // Seleccionar productos de la lista
    const productos = page.locator('[data-testid="producto"]');
    const primerProducto = new ProductoPage(page, productos.nth(0));
    const segundoProducto = new ProductoPage(page, productos.nth(1));

    // Guardar datos antes de agregar
    const nombre1 = await primerProducto.getNombre();
    const precio1 = await primerProducto.getPrecio();
    const nombre2 = await segundoProducto.getNombre();
    const precio2 = await segundoProducto.getPrecio();

    // Agregar al carrito
    await primerProducto.addToCart();
    await segundoProducto.addToCart();

    // Ir al carrito
    await home.openCarrito();

    // Validaciones
    await expect(carrito.items).toHaveCount(2);

    const nombres = await carrito.getNombres();
    const precios = await carrito.getPrecios();
    const subtotal = await carrito.getSubtotal();

    expect(nombres).toContain(nombre1);
    expect(nombres).toContain(nombre2);
    expect(precios).toContain(precio1);
    expect(precios).toContain(precio2);

    expect(subtotal).toBeCloseTo(precio1 + precio2, 0);
  });
});
