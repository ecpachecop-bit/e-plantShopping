# Paradise Nursery — e-plantShopping

Proyecto final de IBM Skills Network: tienda de plantas con React, Redux Toolkit y Vite. Incluye inicio, catálogo y carrito. La interfaz está en español y conserva los nombres de archivo exigidos por la rúbrica.

## Aplicación y repositorio

- Aplicación: https://ecpachecop-bit.github.io/e-plantShopping/
- Repositorio público: https://github.com/ecpachecop-bit/e-plantShopping

## Entregables para la evaluación

| Archivo | Enlace público |
| --- | --- |
| README.md | https://github.com/ecpachecop-bit/e-plantShopping/blob/main/README.md |
| AboutUs.jsx | https://github.com/ecpachecop-bit/e-plantShopping/blob/main/src/AboutUs.jsx |
| App.css | https://github.com/ecpachecop-bit/e-plantShopping/blob/main/src/App.css |
| App.jsx | https://github.com/ecpachecop-bit/e-plantShopping/blob/main/src/App.jsx |
| CartSlice.jsx | https://github.com/ecpachecop-bit/e-plantShopping/blob/main/src/CartSlice.jsx |
| ProductList.jsx | https://github.com/ecpachecop-bit/e-plantShopping/blob/main/src/ProductList.jsx |
| CartItem.jsx | https://github.com/ecpachecop-bit/e-plantShopping/blob/main/src/CartItem.jsx |
| store.js | https://github.com/ecpachecop-bit/e-plantShopping/blob/main/src/store.js |
| main.jsx | https://github.com/ecpachecop-bit/e-plantShopping/blob/main/src/main.jsx |

## Funcionalidad

- Inicio con fotografía local en `App.css`, nombre, descripción en `AboutUs.jsx` y botón **Comenzar / Get Started**.
- 18 plantas distintas, seis por categoría en tres categorías, con fotografía, nombre, descripción y precio.
- Añadir mediante `addItem` desactiva el botón y muestra «Añadida al carrito». El botón se habilita de nuevo cuando se elimina la planta.
- Cabecera compartida con Inicio, Plantas y Carrito. El indicador suma todas las unidades.
- Carrito con miniatura, nombre, precio unitario, cantidad, subtotal por producto, total de plantas y coste total.
- Aumentar, disminuir y eliminar actualiza todos los valores. Disminuir desde una unidad elimina el producto, como indica el laboratorio.
- Continuar comprando conserva la selección. Las rutas hash permiten usar atrás/adelante del navegador y GitHub Pages.
- Pagar muestra **Próximamente**. No recoge datos personales, procesa pagos ni crea pedidos reales.
- Diseño adaptable, navegación por teclado y etiquetas accesibles.

## Redux

`CartSlice.jsx` exporta `addItem`, `removeItem`, `updateQuantity` y los selectores de cantidad y coste. `store.js` configura `cart`; `main.jsx` envuelve la aplicación con `Provider`. Los componentes usan `useSelector` y `useDispatch`. Los botones se derivan del carrito real para evitar inconsistencias después de eliminar productos.

Los precios son números en USD y los importes se suman en centavos enteros. Las cantidades negativas, fraccionarias o inválidas se rechazan. El carrito se mantiene entre páginas y se reinicia al recargar, como estado de sesión del ejercicio.

## Ejecutar en Skills Network Labs o localmente

```sh
git clone https://github.com/ecpachecop-bit/e-plantShopping.git
cd e-plantShopping
npm ci
npm run preview
```

En Labs: **Skills Network Toolbox → Launch Application → puerto 4173**. Si está ocupado por el proyecto de práctica, usar `npm run preview -- --port 4174` y abrir 4174. Para desarrollo: `npm run dev -- --host`.

## Verificación

```sh
npm test
npm run lint
npm run build
```

Ocho pruebas cubren estado vacío, altas, cambios de cantidad, eliminación, reingreso, valores inválidos, precisión monetaria y catálogo. Caso manual: Snake Plant ($15) + Peace Lily ($18) = **2 plantas / $33**; aumentar Snake Plant = **3 / $48**; disminuir = **2 / $33**; eliminar Snake Plant = **1 / $18**; disminuir Peace Lily hasta cero = **0 / $0**.

## Publicación

GitHub Pages publica `docs` de `main`. Para actualizar: `npm run build` y `node scripts/package.mjs`; después confirmar y subir los cambios. `docs/index.html` contiene una compilación autónoma con estilos, lógica e imágenes. Las rutas relativas y hash permiten usar la misma compilación en Labs y Pages.

## Créditos

Basado en `ibm-developer-skills-network/e-plantShopping`, licencia Apache-2.0; se conserva LICENSE. Fotografías del catálogo base de IBM, optimizadas e incluidas en el proyecto. Fuentes en [IMAGE_CREDITS.md](IMAGE_CREDITS.md). Se conservan los precios y nombres de la selección de plantas, con descripciones de presentación en español.
