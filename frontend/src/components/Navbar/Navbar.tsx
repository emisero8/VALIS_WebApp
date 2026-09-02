import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { useState, useEffect } from 'react';
import { Briefcase, Backpack, ShoppingBag, Package, User, Headphones, Phone } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const totalItems = useCartStore(s => s.items.reduce((acc, i) => acc + i.quantity, 0));
  const openCart = useCartStore(s => s.openCart);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Valijas',    path: '/coleccion/valijas',    icon: <Briefcase   size={14} strokeWidth={1.5} /> },
    { label: 'Mochilas',   path: '/coleccion/mochilas',   icon: <Backpack    size={14} strokeWidth={1.5} /> },
    { label: 'Bolsos',     path: '/coleccion/bolsos',     icon: <ShoppingBag size={14} strokeWidth={1.5} /> },
    { label: 'Accesorios', path: '/coleccion/accesorios', icon: <Package     size={14} strokeWidth={1.5} /> },
  ];

  const bottomLinks = [
    { label: 'Cuenta',  icon: <User       size={14} strokeWidth={1.5} /> },
    { label: 'Soporte', icon: <Headphones size={14} strokeWidth={1.5} /> },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        {/* Desktop left nav */}
        <div className="navbar__left">
          <Link
            to="/"
            className={`navbar__link navbar__link--home ${location.pathname === '/' ? 'active' : ''}`}
          >
            Inicio
          </Link>
          <span className="navbar__separator" />
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`navbar__link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar__center">
          <Link to="/" className="navbar__logo" aria-label="Valis Home">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580.77 189.2" height="20">
              <g fill="currentColor">
                <path d="M0,33.04h45.86l34.83,88.82,34.83-88.82h45.57l-59.79,154.12c-.2.2-.39.49-.58.87-.2.39-.39.58-.58.58h-38.9c-.2,0-.34-.14-.44-.43-.1-.29-.34-.63-.72-1.02L0,33.04Z"/>
                <path d="M263.24,179.61c-11.61,5.62-23.32,8.42-35.12,8.42-21.29,0-39.48-7.62-54.57-22.87-15.1-15.25-22.64-33.55-22.64-54.92s7.59-39.86,22.78-54.92c15.19-15.05,33.52-22.58,55-22.58,16.06,0,30.81,4.69,44.26,14.08,13.45,9.39,22.88,21.63,28.3,36.72,3.09,8.71,4.64,15.97,4.64,21.77v82.72h-42.67v-8.42ZM193.57,110.25c0,9.48,3.43,17.66,10.3,24.53,6.87,6.87,15.04,10.3,24.53,10.3s17.66-3.43,24.53-10.3c6.86-6.87,10.3-15.04,10.3-24.53s-3.39-17.37-10.16-24.24c-6.77-6.86-14.9-10.3-24.38-10.3s-17.71,3.34-24.67,10.01c-6.97,6.68-10.45,14.85-10.45,24.53Z"/>
                <path d="M316.35,0h42.67v140.43c0,.77.72,1.89,2.18,3.34,1.45,1.45,2.66,2.18,3.63,2.18h17.42l.29,42.67h-20.9c-2.52,0-5.71-.58-9.58-1.74-16.83-5.03-27.96-15.67-33.38-31.93-1.55-4.64-2.32-8.22-2.32-10.74V0Z"/>
                <path d="M403.71,31.88h42.67v156.15h-42.67V31.88Z"/>
                <path d="M470.47,145.95h18.29c1.74,0,3.82-1.11,6.24-3.34,2.42-2.22,3.82-4.21,4.21-5.95l11.03-61.24c2.13-11.61,8.46-21.77,19.01-30.48,10.54-8.7,21.62-13.06,33.23-13.06h18.29v42.96h-16.26c-2.32,0-4.89,1.02-7.69,3.05-2.81,2.03-4.4,4.21-4.79,6.53l-11.03,61.82c-1.36,8.13-5.32,15.67-11.9,22.64-11.42,12.38-23.7,19.06-36.86,20.03-2.32.19-9.58.29-21.77.29v-43.25Z"/>
              </g>
            </svg>
          </Link>
        </div>

        {/* Right actions */}
        <div className="navbar__right">
          <button
            id="cart-trigger"
            className="navbar__cart-btn"
            onClick={openCart}
            aria-label="Abrir carrito"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {totalItems > 0 && (
              <span className="navbar__cart-badge">{totalItems}</span>
            )}
          </button>

          <button
            className="navbar__hamburger"
            onClick={() => setMobileMenuOpen(v => !v)}
            aria-label="Menú"
          >
            <span className="text-label">MENÚ</span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-menu__inner" onClick={e => e.stopPropagation()}>
            <div className="mobile-menu__header">
              <span className="text-label">NAVEGACIÓN</span>
              <button onClick={() => setMobileMenuOpen(false)} className="mobile-menu__close">
                ✕
              </button>
            </div>
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`mobile-menu__link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mobile-menu__icon">{link.icon}</span>
                {link.label}
              </Link>
            ))}
            <div className="mobile-menu__bottom">
              <div className="mobile-menu__divider" />
              {bottomLinks.map(link => (
                <span key={link.label} className="mobile-menu__link mobile-menu__link--disabled">
                  <span className="mobile-menu__icon">{link.icon}</span>
                  {link.label}
                </span>
              ))}
              <div className="mobile-menu__divider" />
              <a
                href="https://wa.me/543425592327"
                target="_blank"
                rel="noreferrer"
                className="mobile-menu__contact"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Phone size={14} strokeWidth={1.5} />
                Contáctanos
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
