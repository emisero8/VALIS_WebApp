import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Footer.css';

export default function Footer() {
  const revealRef = useScrollReveal<HTMLElement>();

  return (
    <footer className="footer" ref={revealRef}>
      <div className="footer__inner reveal">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">VALIS</Link>
          <span className="text-label footer__copy">© 2024 VALIS TRAVEL & BAGS</span>
        </div>
        <nav className="footer__nav">
          <Link to="/privacidad" className="footer__link">Política de Privacidad</Link>
          <Link to="/envios" className="footer__link">Envíos y Devoluciones</Link>
          <Link to="/terminos" className="footer__link">Términos</Link>
          <Link to="/contacto" className="footer__link">Contacto</Link>
        </nav>
      </div>
    </footer>
  );
}
