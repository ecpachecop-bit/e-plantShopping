import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSync } from 'esbuild';
import { configureStore } from '@reduxjs/toolkit';
// Se prueba el archivo JSX real con el compilador incluido en Vite.
const load = async entry => { const { outputFiles } = buildSync({ entryPoints: [entry], bundle: true, platform: 'node', format: 'esm', write: false }); return import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`); };
const { default: cart, addItem, removeItem, updateQuantity, selectCartQuantity, selectCartTotal } = await load('src/CartSlice.jsx');
const makeStore = () => configureStore({ reducer: { cart } });
const snake = { id: 'snake-plant', name: 'Snake Plant', cost: 15, image: 'snake.jpg' };
const lily = { id: 'peace-lily', name: 'Peace Lily', cost: 18, image: 'lily.jpg' };
test('Carrito vacío: cero unidades y coste cero', () => { const s = makeStore().getState(); assert.equal(selectCartQuantity(s), 0); assert.equal(selectCartTotal(s), 0); });
test('Añadir conserva imagen, nombre, precio y calcula 33', () => { const s = makeStore(); s.dispatch(addItem(snake)); s.dispatch(addItem(lily)); assert.equal(selectCartQuantity(s.getState()), 2); assert.equal(selectCartTotal(s.getState()), 33); assert.deepEqual(s.getState().cart.items[0], { ...snake, quantity: 1 }); });
test('Aumentar y disminuir actualiza cantidades y totales: 33, 48, 33', () => { const s = makeStore(); s.dispatch(addItem(snake)); s.dispatch(addItem(lily)); s.dispatch(updateQuantity({ id: snake.id, quantity: 2 })); assert.equal(selectCartQuantity(s.getState()), 3); assert.equal(selectCartTotal(s.getState()), 48); s.dispatch(updateQuantity({ id: snake.id, quantity: 1 })); assert.equal(selectCartQuantity(s.getState()), 2); assert.equal(selectCartTotal(s.getState()), 33); });
test('Cantidad cero elimina y permite volver a añadir', () => { const s = makeStore(); s.dispatch(addItem(snake)); s.dispatch(updateQuantity({ id: snake.id, quantity: 0 })); assert.equal(s.getState().cart.items.length, 0); s.dispatch(addItem(snake)); assert.equal(selectCartQuantity(s.getState()), 1); });
test('Eliminar quita todas las unidades y conserva las otras plantas', () => { const s = makeStore(); s.dispatch(addItem(snake)); s.dispatch(addItem(snake)); s.dispatch(addItem(lily)); assert.equal(s.getState().cart.items.length, 2); s.dispatch(removeItem(snake.id)); assert.equal(selectCartQuantity(s.getState()), 1); assert.equal(selectCartTotal(s.getState()), 18); });
test('Cantidades inválidas no corrompen el carrito', () => { const s = makeStore(); s.dispatch(addItem(snake)); for (const quantity of [-1, 1.5, NaN, Infinity, '2']) s.dispatch(updateQuantity({ id: snake.id, quantity })); assert.equal(selectCartQuantity(s.getState()), 1); });
test('Los centavos se suman exactamente', () => { const s = makeStore(); s.dispatch(addItem({ ...snake, cost: 0.1 })); s.dispatch(addItem({ ...lily, cost: 0.2 })); assert.equal(selectCartTotal(s.getState()), 0.3); });
test('Tres categorías, seis plantas únicas por categoría, imágenes y precios', async () => { const { plantsArray } = await load('src/plants.js'); assert.equal(plantsArray.length, 3); const ids = new Set(); for (const category of plantsArray) { assert.equal(category.plants.length, 6); for (const plant of category.plants) { assert.ok(!ids.has(plant.id)); ids.add(plant.id); assert.ok(plant.name && plant.image.startsWith('data:image/jpeg;base64,') && plant.cost > 0); } } assert.equal(ids.size, 18); });
