
---

# Prueba Técnica de Automatización - Playwright

## Descripción del proyecto

Se implementó una **tienda mínima viable** para simular un entorno real de e-commerce, con categorías "Amor" y "Cumpleaños", carrito de compras y manejo de stock básico. Esto permite ejecutar los tests E2E de Playwright de manera funcional sin depender de un sitio externo.

El proyecto incluye:

* **Servidor local con Express** (`server.js`) que sirve páginas simuladas (`/public`).
* **Página de inicio, categorías y carrito** en `/public` (HTML + scripts).
* **Carrito funcional** con `localStorage` para agregar, listar y eliminar productos.
* Tests Playwright que validan escenarios de compra y carrito de forma automática.
* Posibilidad de **demostración visual interactiva**, usando un navegador normal para mostrar la tienda y permitir compras manuales.
* **Evidencia completa de tests**: capturas, videos, traces y storageState para sesiones persistentes.

---

## Estructura del proyecto

```
/tests
  /e2e
    amor.spec.ts       <-- Test E2E Amor
    cumple.spec.ts     <-- Test E2E Cumpleaños
    carrito.spec.ts    <-- Test parametrizado (reto extra)
/pages
  home.page.ts         <-- Page Object Home
  categoria.page.ts    <-- Page Object Categoría
  producto.page.ts     <-- Page Object Producto
  carrito.page.ts      <-- Page Object Carrito
/fixtures
  test-data.ts         <-- Datos de prueba
/public
  index.html           <-- Home
  amor.html            <-- Categoría Amor
  cumpleanos.html      <-- Categoría Cumpleaños
  carrito.html         <-- Carrito
  js/
    cart.js            <-- Lógica de carrito (agregar, eliminar, render)
server.js              <-- Servidor Express que simula la tienda
playwright.config.ts   <-- Configuración de Playwright (traces, videos, storageState)
state.json             <-- Estado de sesión (puede estar vacío `{}`)
/README.md              <-- Este archivo
```

---

## Escenarios implementados

### Escenario 1: Amor

* Navegar al home y abrir categoría **“Amor”**.
* Seleccionar **2 productos distintos**.
* Abrir detalle de cada producto y **agregar al carrito**.
* Validaciones:

  * Cantidad de ítems en el carrito.
  * Nombres y precios correctos.
  * Subtotal = suma de precios.
* Intercepta la llamada de red (`page.waitForResponse`) y valida status `2xx` y ID del producto.

### Escenario 2: Cumpleaños

* Agregar **1 producto de Cumpleaños**.
* Validar que el **contador del carrito** se actualiza.
* Eliminar el producto y validar que el **carrito queda vacío**.
* Captura de pantalla antes y después de eliminar.
* Reintentos controlados con `test.retry` para escenarios susceptibles a fallos.

### Reto Extra (opcional)

* Test **parametrizado** que ejecuta los escenarios de Amor y Cumpleaños usando una matriz de datos.
* Guarda y restaura **estado de sesión** (`storageState`) para acelerar la navegación inicial.
* Reporte avanzado con **traces**, **videos on-failure** y **capturas clave**.

---

## Cómo ejecutar el proyecto

Aquí se detallan **los terminales y su función**, para que un evaluador comprenda todo el flujo.

### 1️⃣ Terminal 1 – Instalar dependencias y Playwright

```bash
npm install
npm install -D @playwright/test
npx playwright install --with-deps
```

**Qué hace:**

* Instala todas las dependencias del proyecto y Playwright.
* Descarga los navegadores necesarios (Chromium, Firefox, WebKit) para los tests.

---

### 2️⃣ Terminal 2 – Iniciar el servidor local (demostración interactiva)

```bash
node server.js
```

**Qué hace:**

* Levanta un servidor local en `http://localhost:3000`.
* Permite abrir la tienda en cualquier navegador normal y **probarla manualmente**, interactuando con productos y carrito.

**Para demostración visual:**

* Abre un navegador (Chrome, Edge, Firefox).
* Navega a `http://localhost:3000`.
* Ahora puedes navegar por categorías, agregar y eliminar productos, y ver totales en tiempo real.

> Esta opción permite al evaluador ver la tienda funcionando de manera **visual e interactiva**.

---

### 3️⃣ Terminal 3 – Ejecutar tests E2E automáticos

```bash
npx playwright test
```

**Qué hace:**

* Ejecuta todos los tests definidos en `/tests/e2e`.
* Valida que el flujo de la tienda funciona correctamente:

  * Agregar productos.
  * Calcular subtotal.
  * Eliminar productos.
* Abre instancias de navegador controladas por Playwright que **se cierran automáticamente** al terminar los tests.
* Genera evidencia avanzada:

  * **Capturas** solo si un test falla.
  * **Videos** de ejecución on-failure.
  * **Traces** para inspección de flujos y debugging.
  * Uso de **storageState** para sesiones persistentes (opcional).

> Esto permite al evaluador revisar todo el flujo sin necesidad de intervención manual.

---

### 4️⃣ Terminal 4 – Abrir reporte HTML de los tests

```bash
npx playwright show-report
```

**Qué hace:**

* Abre un reporte visual en el navegador con:

  * Resultados de cada test (aprobado/fallido).
  * Capturas de pantalla generadas durante las pruebas.
  * Videos y traces.
  * Subtotales y conteo de ítems validados automáticamente.
* Permite al evaluador revisar **la evidencia completa** sin necesidad de ejecutar los tests de nuevo.

---

## Nota importante

* El proyecto utiliza **servidor local** (`http://localhost:3000`) para simular la tienda.
* Los tests E2E funcionan correctamente contra este servidor y generan evidencia funcional.
* La tienda puede usarse **interactivamente en un navegador normal** para demostración visual, mientras los tests se ejecutan por separado.
* **Todas las configuraciones de trace, video, screenshot y storageState están activas**, cumpliendo los criterios de evaluación para calidad y trazabilidad.
* Esto asegura que la **prueba técnica se puede evaluar completamente** de manera clara y entendible, sin ambigüedades.

---

