import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './HomePage.css';

export default function HomePage() {
  const revealRef = useScrollReveal<HTMLElement>();

  return (
    <main className="home" ref={revealRef}>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__content">
          <span className="tag hero__collection-tag reveal stagger-1">Colección 01</span>
          <h1 className="text-display hero__title reveal stagger-2">
            EQUIPAMIENTO<br />ARQUITECTÓNICO
          </h1>
          <p className="text-body-md hero__desc reveal stagger-3">
            Diseñado para el nómada urbano. Ingeniería de precisión, materiales de vanguardia
            y una estética purista que desafía la convención.
          </p>
          <div className="hero__ctas reveal stagger-4">
            <Link to="/coleccion" id="hero-explore" className="btn btn-primary btn-lg">
              EXPLORAR COLECCIÓN →
            </Link>
            <a
              href="https://www.instagram.com/valis__shop/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', borderRadius: '15px', padding: '0.8rem 1.5rem' }}
            >
              <svg fill="currentColor" width="18px" height="18px" viewBox="0 0 32 32" id="Camada_1" version="1.1" xmlSpace="preserve" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
                <g>
                  <path d="M22.3,8.4c-0.8,0-1.4,0.6-1.4,1.4c0,0.8,0.6,1.4,1.4,1.4c0.8,0,1.4-0.6,1.4-1.4C23.7,9,23.1,8.4,22.3,8.4z" />
                  <path d="M16,10.2c-3.3,0-5.9,2.7-5.9,5.9s2.7,5.9,5.9,5.9s5.9-2.7,5.9-5.9S19.3,10.2,16,10.2z M16,19.9c-2.1,0-3.8-1.7-3.8-3.8   c0-2.1,1.7-3.8,3.8-3.8c2.1,0,3.8,1.7,3.8,3.8C19.8,18.2,18.1,19.9,16,19.9z" />
                  <path d="M20.8,4h-9.5C7.2,4,4,7.2,4,11.2v9.5c0,4,3.2,7.2,7.2,7.2h9.5c4,0,7.2-3.2,7.2-7.2v-9.5C28,7.2,24.8,4,20.8,4z M25.7,20.8   c0,2.7-2.2,5-5,5h-9.5c-2.7,0-5-2.2-5-5v-9.5c0-2.7,2.2-5,5-5h9.5c2.7,0,5,2.2,5,5V20.8z" />
                </g>
              </svg>
              CONOCÉ NUESTRAS REDES
            </a>
          </div>
        </div>

        <div className="hero__visual reveal--scale">
          <img
            /*src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&q=90"*/
            src="https://res.cloudinary.com/yjqwmbaq/image/upload/v1785341530/StockCake-Aventura_con_tarjeta_de_embarque-424496-standard_ksb7bd.jpg"
            alt="VALIS V-1 — Carry-On"
            className="hero__img"
          />
          <div className="hero__fig-label">
            <span className="text-label">FIG 01. VALIS V-1</span>
          </div>
        </div>
      </section>

      {/* ── Manifesto ── */}
      <section className="manifesto">
        <div className="manifesto__text">
          <h2 className="text-headline-lg manifesto__title reveal--left">
            ELEGANCIA DISRUPTIVA<br />EN MOVIMIENTO
          </h2>
          <a href="/manifiesto" className="btn-ghost reveal--left stagger-2">
            CONOCENOS MEJOR →
          </a>
        </div>

        <div className="manifesto__gallery">
          <div className="manifesto__img-wrap reveal--scale stagger-1">
            <span className="tag manifesto__img-label">VALIS 0-1</span>
            <img
              /*src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80"*/
              src="https://res.cloudinary.com/yjqwmbaq/image/upload/v1785340850/SaveClip.App_753150815_18036899294653396_107342063394170599_n_iqapho.jpg"
              alt="Detalle técnico VALIS"
              className="manifesto__img"
            />
          </div>
          <div className="manifesto__img-wrap manifesto__img-wrap--offset reveal--scale stagger-3">
            <span className="tag manifesto__img-label">VALIS 0-2</span>
            <img
              /*src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80"*/
              src="https://res.cloudinary.com/yjqwmbaq/image/upload/v1785340852/SaveClip.App_753306869_18036899270653396_3432501335248929356_n_qcwf9d.jpg"
              alt="Nómada urbano con VALIS"
              className="manifesto__img"
            />
          </div>
        </div>
      </section>

      {/* ── Collections Grid ── */}
      <section className="home-collections">
        <div className="home-collection-card reveal--scale stagger-1">
          <div className="home-collection-card__img-wrap">
            <img
              /*src="https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=900&q=80"*/
              src="https://res.cloudinary.com/yjqwmbaq/image/upload/v1785360623/cat1_qdids6.png"
              alt="Colección Principal"
            />
          </div>
          <div className="home-collection-card__body">
            <span className="text-label" style={{ color: 'var(--color-secondary)' }}>CAT 01</span>
            <h3 className="text-headline-md">Colección Principal</h3>
            <p className="text-body-sm" style={{ color: 'var(--color-on-surface-variant)', maxWidth: 300 }}>
              Valijas, mochilas y bolsos de expedición. Resistencia balística, precisión milimétrica.
            </p>
            <Link to="/coleccion" id="home-link-coleccion" className="btn btn-primary btn-sm" style={{ marginTop: 'var(--space-md)', alignSelf: 'flex-start' }}>
              VER COLECCIÓN →
            </Link>
          </div>
        </div>

        <div className="home-collection-card reveal--scale stagger-3">
          <div className="home-collection-card__img-wrap">
            <img
              /*src="https://images.unsplash.com/photo-1643208589889-0735ad7218f0?w=900&q=80"*/
              src="https://res.cloudinary.com/yjqwmbaq/image/upload/v1785360916/cat22_qpr8yo.png"
              alt="Esenciales"
            />
          </div>
          <div className="home-collection-card__body">
            <span className="text-label" style={{ color: 'var(--color-secondary)' }}>CAT 02</span>
            <h3 className="text-headline-md">Accesorios</h3>
            <p className="text-body-sm" style={{ color: 'var(--color-on-surface-variant)', maxWidth: 300 }}>
              Complementos de viaje diseñados para integrarse al ecosistema VALIS. Organizadores, porta documentos y más.
            </p>
            <Link to="/accesorios" id="home-link-accesorios" className="btn btn-primary btn-sm" style={{ marginTop: 'var(--space-md)', alignSelf: 'flex-start' }}>
              VER ACCESORIOS →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Sticky Logo ── */}
      <div className="home__sticky-logo-wrapper">
        <div className="home__sticky-logo">
          <img src="https://res.cloudinary.com/yjqwmbaq/image/upload/v1785436171/Isotipo_wsj2x4.svg" alt="Valis Isotipo" />
        </div>
      </div>
    </main>
  );
}
