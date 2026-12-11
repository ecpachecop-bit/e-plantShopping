import { useState } from 'react';
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartQuantity } from './CartSlice.jsx';
import { plantsArray } from './plants.js';
import './ProductList.css';
const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
export function Navbar({ page }) {
  const totalQuantity = useSelector(selectCartQuantity);
  return <header className="navbar">
    <a className="brand" href="#/inicio" aria-label="Paradise Nursery, Inicio"><span className="brand-symbol" aria-hidden="true">✳</span><span>Paradise Nursery<small>Donde el verde encuentra la calma</small></span></a>
    <nav aria-label="Navegación principal"><a href="#/inicio">Inicio</a><a href="#/plantas" aria-current={page === 'plantas' ? 'page' : undefined}>Plantas</a>
      <a className="cart-link" href="#/carrito" aria-current={page === 'carrito' ? 'page' : undefined} aria-label={`Carrito: ${totalQuantity} plantas`}>
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none"><path d="M3 5h4l4 16h14l4-12H8M12 26h.01M24 26h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg><span className="cart-label">Carrito</span><span className="cart-count" aria-live="polite" aria-atomic="true">{totalQuantity}</span>
      </a>
    </nav>
  </header>;
}
Navbar.propTypes = { page: PropTypes.string.isRequired };
export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [announcement, setAnnouncement] = useState('');
  // Derivar de Redux permite volver a añadir una planta eliminada.
  const addedToCart = new Set(cartItems.map(item => item.id));
  const handleAddToCart = product => {
    if (addedToCart.has(product.id)) return;
    dispatch(addItem(product)); setAnnouncement(`${product.name} añadida al carrito.`);
  };
  return <main id="main-content" className="catalog-page page-shell">
    <div className="catalog-heading"><div><p className="eyebrow">NUESTRAS COLECCIONES</p><h1 tabIndex="-1">Encuentra tu próximo<br /><em>rincón verde.</em></h1></div><p>Una selección de 18 plantas para llenar tu hogar de vida. Elige tus favoritas y cultiva tu propio paraíso.</p></div>
    <nav className="category-nav" aria-label="Categorías de plantas">{plantsArray.map(group => <a key={group.id} href="#/plantas" onClick={e => { e.preventDefault(); document.getElementById(group.id)?.scrollIntoView({ behavior: 'smooth' }); }}>{group.category}<span>6</span></a>)}</nav>
    <p className="sr-only" role="status">{announcement}</p><div className="product-grid">
      {plantsArray.map(group => <section className="category-section" id={group.id} key={group.id} aria-labelledby={`${group.id}-title`}>
        <div className="section-heading"><div><h2 id={`${group.id}-title`}>{group.category}</h2><p>{group.description}</p></div><span>6 plantas</span></div>
        <div className="product-list">{group.plants.map(plant => <article className="product-card" key={plant.id}>
          <div className="product-image-wrap"><img className="product-image" src={plant.image} alt={plant.name} loading="lazy" width="360" height="270" /><span className="plant-label">PARADISE NURSERY</span></div>
          <div className="product-body"><div className="product-title-row"><h3>{plant.name}</h3><strong className="product-cost">{money(plant.cost)}</strong></div><p className="product-description">{plant.description}</p>
            <button className="product-button" disabled={addedToCart.has(plant.id)} onClick={() => handleAddToCart(plant)} aria-label={addedToCart.has(plant.id) ? `${plant.name} añadida al carrito` : `Añadir ${plant.name} a la cesta`}>{addedToCart.has(plant.id) ? '✓ Añadida al carrito' : 'Añadir a la cesta'}</button>
          </div></article>)}</div>
      </section>)}
    </div>
  </main>;
}
