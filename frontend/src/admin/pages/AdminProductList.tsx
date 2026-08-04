import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminProducts, toggleProduct, deleteProduct } from '../api/adminApi';

interface Toast { id: number; msg: string; type: 'success' | 'error' }

export default function AdminProductList() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [confirmDelete, setConfirmDelete] = useState<any | null>(null);

  function addToast(msg: string, type: 'success' | 'error' = 'success') {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }

  async function load() {
    try {
      const data = await getAdminProducts();
      setProducts(data);
      setFiltered(data);
    } catch {
      addToast('Error al cargar productos', 'error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.sku?.toLowerCase().includes(q) ||
        p.category?.name?.toLowerCase().includes(q)
      )
    );
  }, [search, products]);

  async function handleToggle(p: any) {
    try {
      await toggleProduct(p.id);
      await load();
      addToast(`"${p.name}" ${p.active ? 'desactivado' : 'activado'}`);
    } catch {
      addToast('Error al cambiar estado', 'error');
    }
  }

  async function handleDelete() {
    if (!confirmDelete) return;
    try {
      await deleteProduct(confirmDelete.id);
      await load();
      addToast(`"${confirmDelete.name}" eliminado`);
    } catch {
      addToast('Error al eliminar', 'error');
    } finally {
      setConfirmDelete(null);
    }
  }

  function formatPrice(p: number) {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(p);
  }

  return (
    <>
      <div className="admin-page">
        <div className="admin-page__header">
          <div>
            <h1 className="admin-page__title">Productos</h1>
            <p className="admin-page__subtitle">{products.length} productos en total</p>
          </div>
          <button
            id="admin-new-product-btn"
            className="adm-btn adm-btn-primary"
            onClick={() => navigate('/admin/productos/nuevo')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Nuevo producto
          </button>
        </div>

        <div className="adm-table-wrap">
          <div className="adm-table-toolbar">
            <div className="adm-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                id="admin-product-search"
                type="text"
                placeholder="Buscar por nombre, SKU o categoría..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--adm-text-dim)' }}>
              {filtered.length} resultado{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>

          {loading ? (
            <div className="adm-loading-page"><div className="adm-spinner" />Cargando...</div>
          ) : filtered.length === 0 ? (
            <div className="adm-empty">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
              </svg>
              <p>No se encontraron productos</p>
            </div>
          ) : (
            <table className="adm-table">
              <thead>
                <tr>
                  <th style={{ width: 64 }}>Img</th>
                  <th>Producto</th>
                  <th>SKU</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Variantes</th>
                  <th>Estado</th>
                  <th style={{ width: 120 }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id}>
                    <td>
                      {p.images && p.images.length > 0 ? (
                        <img src={p.images[0].url} alt={p.name} className="adm-table__img" />
                      ) : (
                        <div className="adm-table__img-placeholder">📷</div>
                      )}
                    </td>
                    <td data-label="Producto">
                      <div className="adm-table__name">{p.name}</div>
                      {p.subtitle && <div className="adm-table__sub">{p.subtitle}</div>}
                      {p.tag && <span className="adm-badge adm-badge-tag" style={{ marginTop: 4 }}>{p.tag}</span>}
                      {/* Estado visible solo en mobile (dentro del bloque de producto) */}
                      <span
                        className={`adm-badge ${p.active ? 'adm-badge-active' : 'adm-badge-inactive'} adm-badge--mobile-only`}
                        style={{ marginTop: 6, display: 'none' }}
                      >
                        {p.active ? '● Activo' : '○ Inactivo'}
                      </span>
                    </td>
                    <td data-label="SKU" className="adm-td-sku">
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: 'var(--adm-text-muted)' }}>
                        {p.sku}
                      </span>
                    </td>
                    <td data-label="Categoría" style={{ color: 'var(--adm-text-muted)', fontSize: 13 }}>
                      {p.category?.name ?? '—'}
                    </td>
                    <td data-label="Precio">
                      <span className="adm-table__price">{formatPrice(p.price)}</span>
                    </td>
                    <td data-label="Variantes" className="adm-td-variants" style={{ fontSize: 12, color: 'var(--adm-text-muted)' }}>
                      {p.variants?.length ?? 0} variante{p.variants?.length !== 1 ? 's' : ''}
                    </td>
                    <td data-label="Estado" className="adm-td-estado">
                      <span className={`adm-badge ${p.active ? 'adm-badge-active' : 'adm-badge-inactive'}`}>
                        {p.active ? '● Activo' : '○ Inactivo'}
                      </span>
                    </td>
                    <td className="adm-td-actions">
                      <div className="adm-table__actions">
                        <button
                          className="adm-btn adm-btn-ghost adm-btn-sm adm-btn-icon"
                          title="Editar"
                          onClick={() => navigate(`/admin/productos/${p.id}`)}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                          </svg>
                          <span className="adm-btn-label">Editar</span>
                        </button>
                        <button
                          className="adm-btn adm-btn-ghost adm-btn-sm adm-btn-icon"
                          title={p.active ? 'Desactivar' : 'Activar'}
                          onClick={() => handleToggle(p)}
                          style={{ color: p.active ? 'var(--adm-warning)' : 'var(--adm-success)' }}
                        >
                          {p.active ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>
                            </svg>
                          ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                            </svg>
                          )}
                          <span className="adm-btn-label">{p.active ? 'Desactivar' : 'Activar'}</span>
                        </button>
                        <button
                          className="adm-btn adm-btn-danger adm-btn-sm adm-btn-icon"
                          title="Eliminar"
                          onClick={() => setConfirmDelete(p)}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                            <polyline points="3,6 5,6 21,6"/><path d="M19,6l-1,14a2,2,0,0,1-2,2H8a2,2,0,0,1-2-2L5,6"/><path d="M10,11v6"/><path d="M14,11v6"/><path d="M9,6V4a1,1,0,0,1,1-1h4a1,1,0,0,1,1,1v2"/>
                          </svg>
                          <span className="adm-btn-label">Eliminar</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>


      {/* Confirm Delete Dialog */}
      {confirmDelete && (
        <div className="adm-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="adm-dialog" onClick={e => e.stopPropagation()}>
            <div className="adm-dialog__title">¿Eliminar producto?</div>
            <div className="adm-dialog__text">
              Estás por eliminar <strong>"{confirmDelete.name}"</strong>. Esta acción no se puede deshacer.
            </div>
            <div className="adm-dialog__actions">
              <button className="adm-btn adm-btn-ghost" onClick={() => setConfirmDelete(null)}>Cancelar</button>
              <button className="adm-btn adm-btn-danger" onClick={handleDelete}>Eliminar</button>
            </div>
          </div>
        </div>
      )}

      {/* Toasts */}
      <div className="adm-toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`adm-toast adm-toast-${t.type}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              {t.type === 'success'
                ? <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/></>
                : <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>
              }
            </svg>
            {t.msg}
          </div>
        ))}
      </div>
    </>
  );
}
