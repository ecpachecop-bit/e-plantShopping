import { useEffect, useState } from 'react';
import AboutUs from './AboutUs';
import ProductList, { Navbar } from './ProductList';
import CartItem from './CartItem';
import './App.css';
const readPage = () => ['plantas', 'carrito'].includes(window.location.hash.slice(2)) ? window.location.hash.slice(2) : 'inicio';
export default function App() {
  const [page, setPage] = useState(readPage);
  useEffect(() => {
    const onNavigate = () => setPage(readPage());
    window.addEventListener('hashchange', onNavigate);
    return () => window.removeEventListener('hashchange', onNavigate);
  }, []);
  useEffect(() => {
    document.title = `${page === 'inicio' ? 'Inicio' : page === 'plantas' ? 'Plantas' : 'Carrito'} | Paradise Nursery`;
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('h1')?.focus({ preventScroll: true });
  }, [page]);
  return <>
    <a className="skip-link" href="#main-content" onClick={e => { e.preventDefault(); document.querySelector('h1')?.focus(); }}>Saltar al contenido</a>
    {page === 'inicio' ? <main id="main-content" className="landing-page">
      <div className="background-image" aria-hidden="true" />
      <div className="landing-top"><span className="brand-symbol" aria-hidden="true">✳</span><span>PARADISE NURSERY</span><span className="landing-note">Naturaleza para tu hogar</span></div>
      <div className="landing-layout"><section className="landing-content">
        <p className="eyebrow">DONDE EL VERDE ENCUENTRA LA CALMA</p>
        <h1 tabIndex="-1">Bienvenido a<br /><em>Paradise</em><br />Nursery.</h1>
        <p className="landing-description">Un poco de naturaleza.<br />Un hogar con más vida.</p>
        <a className="primary-button get-started-button" href="#/plantas" aria-label="Comenzar · Get Started">Comenzar <span lang="en">Get Started</span></a>
        <p className="landing-caption">18 plantas · 3 colecciones · Tu próximo rincón verde</p>
      </section><AboutUs /></div>
      <div className="landing-bottom"><span>Cultiva tu propio paraíso</span><span>PARADISE NURSERY</span></div>
    </main> : <><Navbar page={page} />{page === 'plantas' ? <ProductList /> : <CartItem onContinueShopping={() => { window.location.hash = '/plantas'; }} />}
      <footer className="site-footer"><strong>Paradise Nursery</strong><span>Donde el verde encuentra la calma.</span><span>Precios en USD</span></footer></>}
  </>;
}
