import { useEffect, useState } from 'react';
import { getAdminProducts, updateVariant } from '../api/adminApi';

interface Variant {
  id: number;
  colorName: string;
  colorHex: string;
  image?: { url: string };
  stock: number;
}

interface Product {
  id: number;
  name: string;
  sku: string;
  images?: { url: string }[];
  variants: Variant[];
}

export default function AdminStock() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<number | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    setLoading(true);
    try {
      const data = await getAdminProducts();
      setProducts(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateStock(variantId: number, newStock: number) {
    setSavingId(variantId);
    try {
      await updateVariant(variantId, { stock: newStock });
      // Actualizar estado local
      setProducts(prev => prev.map(p => ({
        ...p,
        variants: p.variants?.map(v => v.id === variantId ? { ...v, stock: newStock } : v) || []
      })));
    } catch (e) {
      console.error('Error updating stock', e);
      alert('Error al actualizar stock');
    } finally {
      setSavingId(null);
    }
  }

  if (loading) {
    return <div className="adm-loading-page"><div className="adm-spinner" />Cargando...</div>;
  }

  return (
    <div className="admin-page">
      <div className="admin-page__header">
        <div>
          <h1 className="admin-page__title">Control de Stock</h1>
          <p className="admin-page__subtitle">Actualizá rápidamente el inventario de tus productos.</p>
        </div>
      </div>

      <div className="adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th style={{ width: 60 }}>IMG</th>
              <th>Producto</th>
              <th>SKU</th>
              <th>Color (Variante)</th>
              <th style={{ width: 150 }}>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.flatMap(p => 
              (p.variants || []).map(v => {
                const imgUrl = v.image?.url || p.images?.[0]?.url || '';
                return (
                  <tr key={`${p.id}-${v.id}`} className="adm-stock-row">
                    <td>
                      {imgUrl ? (
                        <img src={imgUrl} alt={p.name} className="adm-table__img" style={{ width: 40, height: 40 }} />
                      ) : (
                        <div className="adm-table__img-placeholder" style={{ width: 40, height: 40, fontSize: 12 }}>-</div>
                      )}
                    </td>
                    <td className="adm-td-stock-name">
                      <div className="adm-table__name">{p.name}</div>
                      {/* En mobile: mostrar color debajo del nombre */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                        <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: v.colorHex || '#ccc', border: '1px solid var(--adm-border)', flexShrink: 0 }} />
                        <span style={{ fontSize: 12, color: 'var(--adm-text-muted)' }}>{v.colorName}</span>
                      </div>
                    </td>
                    <td className="adm-td-stock-sku"><div className="adm-badge">{p.sku}</div></td>
                    <td className="adm-td-stock-color">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: v.colorHex || '#ccc', border: '1px solid var(--adm-border)' }} title={v.colorHex} />
                        {v.colorName}
                      </div>
                    </td>
                    <td className="adm-td-stock-input">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <input
                          type="number"
                          className="adm-input"
                          style={{ padding: '6px 8px', fontSize: 13, width: 80 }}
                          min="0"
                          value={v.stock}
                          onChange={(e) => handleUpdateStock(v.id, parseInt(e.target.value) || 0)}
                          disabled={savingId === v.id}
                        />
                        {savingId === v.id && <div className="adm-spinner" style={{ width: 14, height: 14 }} />}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
            {products.every(p => !p.variants || p.variants.length === 0) && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', color: 'var(--adm-text-dim)' }}>
                  No hay productos con variantes configuradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
