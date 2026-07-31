import { useEffect, useState } from 'react';
import { getAdminProducts } from '../api/adminApi';

interface Stats {
  total: number;
  active: number;
  inactive: number;
  lowStock: number;
  categories: Record<string, number>;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminProducts().then(products => {
      const active = products.filter((p: any) => p.active).length;
      const inactive = products.length - active;
      const lowStock = products.filter((p: any) =>
        p.variants?.some((v: any) => v.stock <= 3)
      ).length;
      const categories: Record<string, number> = {};
      products.forEach((p: any) => {
        const cat = p.category?.name || 'Sin categoría';
        categories[cat] = (categories[cat] || 0) + 1;
      });
      setStats({ total: products.length, active, inactive, lowStock, categories });
    }).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="adm-loading-page">
        <div className="adm-spinner" />
        Cargando...
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-page__header">
        <div>
          <h1 className="admin-page__title">Dashboard</h1>
          <p className="admin-page__subtitle">Resumen general del catálogo VALIS</p>
        </div>
      </div>

      <div className="adm-stats-grid">
        <div className="adm-stat-card">
          <div className="adm-stat-card__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
          <div className="adm-stat-card__label">Total Productos</div>
          <div className="adm-stat-card__value">{stats?.total ?? 0}</div>
          <div className="adm-stat-card__sub">en el catálogo</div>
        </div>

        <div className="adm-stat-card">
          <div className="adm-stat-card__icon" style={{ background: 'rgba(76, 175, 106, 0.1)' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#4caf6a' }}>
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22,4 12,14.01 9,11.01"/>
            </svg>
          </div>
          <div className="adm-stat-card__label">Activos</div>
          <div className="adm-stat-card__value" style={{ color: 'var(--adm-success)' }}>{stats?.active ?? 0}</div>
          <div className="adm-stat-card__sub">visibles en la tienda</div>
        </div>

        <div className="adm-stat-card">
          <div className="adm-stat-card__icon" style={{ background: 'rgba(217, 64, 64, 0.08)' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#d94040' }}>
              <circle cx="12" cy="12" r="10"/>
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
            </svg>
          </div>
          <div className="adm-stat-card__label">Inactivos</div>
          <div className="adm-stat-card__value" style={{ color: 'var(--adm-danger)' }}>{stats?.inactive ?? 0}</div>
          <div className="adm-stat-card__sub">ocultos en la tienda</div>
        </div>

        <div className="adm-stat-card">
          <div className="adm-stat-card__icon" style={{ background: 'rgba(201, 162, 39, 0.1)' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#c9a227' }}>
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
          <div className="adm-stat-card__label">Stock Bajo</div>
          <div className="adm-stat-card__value" style={{ color: 'var(--adm-warning)' }}>{stats?.lowStock ?? 0}</div>
          <div className="adm-stat-card__sub">productos (≤3 unidades)</div>
        </div>
      </div>

      {/* Distribución por categoría */}
      <div className="adm-form-section" style={{ marginBottom: 0 }}>
        <div className="adm-form-section__title">Productos por categoría</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {Object.entries(stats?.categories ?? {}).map(([cat, count]) => {
            const pct = Math.round((count / (stats?.total || 1)) * 100);
            return (
              <div key={cat}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 13, color: 'var(--adm-text-muted)' }}>{cat}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: 'var(--adm-accent)' }}>
                    {count} ({pct}%)
                  </span>
                </div>
                <div style={{ height: 4, background: 'var(--adm-surface-3)', borderRadius: 2 }}>
                  <div style={{
                    height: '100%',
                    width: `${pct}%`,
                    background: 'var(--adm-primary)',
                    borderRadius: 2,
                    transition: 'width 0.5s ease',
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
