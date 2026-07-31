import { Link } from 'react-router-dom';
import './HomePage.css';

export default function HomePage() {
  return (
    <main className="home">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__content">
          <span className="tag hero__collection-tag">Colección 01</span>
          <h1 className="text-display hero__title">
            EQUIPAMIENTO<br />ARQUITECTÓNICO
          </h1>
          <p className="text-body-md hero__desc">
            Diseñado para el nómada urbano. Ingeniería de precisión, materiales de vanguardia
            y una estética purista que desafía la convención.
          </p>
          <div className="hero__ctas">
            <Link to="/coleccion" id="hero-explore" className="btn btn-primary btn-lg">
              EXPLORAR COLECCIÓN →
            </Link>
            <Link to="/accesorios" className="btn btn-secondary btn-lg">
              ESPECIFICACIONES TÉCNICAS
            </Link>
          </div>
        </div>

        <div className="hero__visual">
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
          <h2 className="text-headline-lg manifesto__title">
            ELEGANCIA DISRUPTIVA<br />EN MOVIMIENTO
          </h2>
          <a href="/manifiesto" className="btn-ghost">
            CONOCENOS MEJOR →
          </a>
        </div>

        <div className="manifesto__gallery">
          <div className="manifesto__img-wrap">
            <span className="tag manifesto__img-label">VALIS 0-1</span>
            <img
              /*src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80"*/
              src="https://res.cloudinary.com/yjqwmbaq/image/upload/v1785340850/SaveClip.App_753150815_18036899294653396_107342063394170599_n_iqapho.jpg"
              alt="Detalle técnico VALIS"
              className="manifesto__img"
            />
          </div>
          <div className="manifesto__img-wrap manifesto__img-wrap--offset">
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
        <div className="home-collection-card">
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

        <div className="home-collection-card">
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
