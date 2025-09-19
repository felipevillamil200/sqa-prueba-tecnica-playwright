import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { CategoriaPage } from '../../pages/categoria.page';
import { ProductoPage } from '../../pages/producto.page';
import { CarritoPage } from '../../pages/carrito.page';

// Matriz de categorías para data-driven
const categorias = [
  { nombre: 'Amor', productosAAgregar: 2 },
  { nombre: 'Cumpleaños', productosAAgregar: 1 }
];

for (const categoriaData of categorias) {
  test.describe(`Escenario ${categoriaData.nombre}`, () => {
    test(`Agregar ${categoriaData.productosAAgregar} productos de ${categoriaData.nombre} al carrito`, async ({ page }, testInfo) => {
      const home = new HomePage(page);
      const categoria = new CategoriaPage(page);
      const carrito = new CarritoPage(page);

      // Ir al home y abrir categoría
      await home.goto();
      await home.openCategoria(categoriaData.nombre);

      // Tomar todos los productos disponibles
      const productosLocators = await categoria.getAllProductos();

      // Seleccionar la cantidad que necesitamos agregar
      const productosAAgregar = productosLocators.slice(0, categoriaData.productosAAgregar)
        .map(locator => new ProductoPage(page, locator));

      const nombres: string[] = [];
      const precios: number[] = [];

      // Agregar productos al carrito y guardar datos
      for (const producto of productosAAgregar) {
        const nombre = await producto.getNombre();
        const precio = await producto.getPrecio();
        nombres.push(nombre);
        precios.push(precio);
        await producto.addToCart();
      }

      // Ir al carrito
      await home.openCarrito();

      // Validaciones
      await expect(carrito.items).toHaveCount(productosAAgregar.length);
      const nombresCarrito = await carrito.getNombres();
      const preciosCarrito = await carrito.getPrecios();
      const subtotal = await carrito.getSubtotal();

      for (const nombre of nombres) {
        expect(nombresCarrito).toContain(nombre);
      }
      for (const precio of precios) {
        expect(preciosCarrito).toContain(precio);
      }

      expect(subtotal).toBeCloseTo(precios.reduce((a, b) => a + b, 0), 0);

      // Opcional: captura de pantalla final
      await testInfo.attach('carrito_final', {
        body: await page.screenshot(),
        contentType: 'image/png',
      });
    });
  });
}
