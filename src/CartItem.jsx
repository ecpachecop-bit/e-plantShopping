import { useState } from 'react';
import PropTypes from 'prop-types';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity, selectCartQuantity, selectCartTotal } from './CartSlice.jsx';
import './CartItem.css';
const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
export default function CartItem({ onContinueShopping }) {
  const cart = useSelector(state => state.cart.items);
  const totalQuantity = useSelector(selectCartQuantity);
  const totalAmount = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const calculateTotalAmount = () => totalAmount;
  const calculateTotalCost = item => Math.round(item.cost * 100) * item.quantity / 100;
  const handleContinueShopping = () => onContinueShopping();
  const handleIncrement = item => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  const handleDecrement = item => item.quantity > 1 ? dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 })) : dispatch(removeItem(item.id));
  const handleRemove = item => dispatch(removeItem(item.id));
  const handleCheckoutShopping = () => setCheckoutMessage('Próximamente. Estamos preparando el proceso de pago. Tu selección permanece en el carrito.');
  return <main id="main-content" className="cart-page page-shell">
    <div className="cart-heading"><p className="eyebrow">TU SELECCIÓN</p><h1 tabIndex="-1">Tu pequeño <em>paraíso.</em></h1><p>Revisa tus plantas y ajusta las cantidades antes de continuar.</p></div>
    <div className="cart-layout"><section className="cart-items" aria-label="Plantas en tu carrito">
      <div className="cart-section-title"><h2>Tu carrito</h2><span aria-live="polite">{totalQuantity} {totalQuantity === 1 ? 'planta' : 'plantas'}</span></div>
      {cart.length === 0 ? <div className="empty-cart"><span aria-hidden="true">✳</span><h3>Tu próxima planta te espera.</h3><p>La cesta está vacía. Explora las colecciones para empezar.</p><button className="primary-button" onClick={handleContinueShopping}>Descubrir plantas</button></div> : cart.map(item => <article className="cart-item" key={item.id} aria-label={item.name}>
        <img className="cart-item-image" src={item.image} alt={item.name} width="160" height="160" />
        <div className="cart-item-details"><h3>{item.name}</h3><p className="unit-price">Precio unitario: <strong>{money(item.cost)}</strong></p>
          <div className="quantity-actions"><div className="quantity-control" role="group" aria-label={`Cantidad de ${item.name}`}><button onClick={() => handleDecrement(item)} aria-label={`Disminuir ${item.name}`}>−</button><output aria-label={`Unidades de ${item.name}`}>{item.quantity}</output><button onClick={() => handleIncrement(item)} aria-label={`Aumentar ${item.name}`}>+</button></div><button className="delete-button" onClick={() => handleRemove(item)} aria-label={`Eliminar ${item.name}`}>Eliminar</button></div>
        </div><div className="cart-item-total"><span>Subtotal</span><strong>{money(calculateTotalCost(item))}</strong></div>
      </article>)}
    </section><aside className="cart-summary" aria-label="Resumen del carrito"><p className="eyebrow">RESUMEN</p><h2>Un hogar más verde.</h2><dl><div><dt>Total de plantas</dt><dd aria-live="polite">{totalQuantity}</dd></div><div className="grand-total"><dt>Coste total</dt><dd aria-live="polite">{money(calculateTotalAmount())}</dd></div></dl><p className="currency-note">Precios expresados en dólares estadounidenses (USD).</p>
      <button className="primary-button checkout-button" onClick={handleCheckoutShopping} disabled={!cart.length}>Pagar</button><button className="secondary-button" onClick={handleContinueShopping}>Continuar comprando</button><p className={`checkout-message${checkoutMessage ? ' visible' : ''}`} role="status">{checkoutMessage}</p>
    </aside></div>
  </main>;
}
CartItem.propTypes = { onContinueShopping: PropTypes.func.isRequired };
