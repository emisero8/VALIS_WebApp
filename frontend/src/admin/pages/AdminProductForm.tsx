import { useEffect, useState, useRef } from 'react';
import type { DragEvent, ChangeEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  getAdminProduct, createProduct, updateProduct,
  uploadImage, addVariant, updateVariant, deleteVariant,
} from '../api/adminApi';

const API_BASE = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL
  : 'http://localhost:8080/api';

interface Category {
  id: number;
  name: string;
}

interface Variant {
  id?: number;
  colorName: string;
  colorHex: string;
  imageUrl: string;
  stock: number;
  _new?: boolean;
  _deleted?: boolean;
}

interface Toast { id: number; msg: string; type: 'success' | 'error' }

export default function AdminProductForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // Form fields
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [material, setMaterial] = useState('');
  const [weight, setWeight] = useState('');
  const [capacity, setCapacity] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [hardware, setHardware] = useState('');
  const [tag, setTag] = useState('');
  const [categoryId, setCategoryId] = useState<number | ''>('');
  const [active, setActive] = useState(true);
  const [images, setImages] = useState<{ id?: number, url: string }[]>([]);
  const [variants, setVariants] = useState<Variant[]>([]);
  const [uploadingImg, setUploadingImg] = useState(false);

  const dropRef = useRef<HTMLDivElement>(null);

  function addToast(msg: string, type: 'success' | 'error' = 'success') {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }

  useEffect(() => {
    fetch(`${API_BASE}/v1/categories`)
      .then(r => r.json())
      .then((data: Category[]) => setCategories(data))
      .catch(() => addToast('Error al cargar categorías', 'error'));
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    getAdminProduct(Number(id)).then(p => {
      setSku(p.sku ?? '');
      setName(p.name ?? '');
      setSubtitle(p.subtitle ?? '');
      setDescription(p.description ?? '');
      setPrice(p.price?.toString() ?? '');
      setMaterial(p.material ?? '');
      setWeight(p.weight ?? '');
      setCapacity(p.capacity ?? '');
      setDimensions(p.dimensions ?? '');
      setHardware(p.hardware ?? '');
      setTag(p.tag ?? '');
      setCategoryId(p.category?.id ?? '');
      setActive(p.active ?? true);
      setImages(p.images ?? []);
      setVariants(p.variants?.map((v: any) => ({
        id: v.id,
        colorName: v.colorName,
        colorHex: v.colorHex ?? '#678832',
        imageUrl: v.image?.url ?? '',
        stock: v.stock ?? 0,
      })) ?? []);
    }).catch(() => addToast('Error al cargar producto', 'error'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  async function handleImageUpload(file: File) {
    if (!file) return;
    setUploadingImg(true);
    try {
      const url = await uploadImage(file);
      setImages(prev => [...prev, { url }]);
      addToast('Imagen subida con éxito');
    } catch {
      addToast('Error al subir imagen', 'error');
    } finally {
      setUploadingImg(false);
    }
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    files.forEach(f => handleImageUpload(f));
  }

  function onFileChange(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    files.forEach(f => handleImageUpload(f));
    e.target.value = '';
  }

  function addVariantRow() {
    setVariants(v => [...v, { colorName: '', colorHex: '#678832', imageUrl: '', stock: 0, _new: true }]);
  }

  function updateVariantField(idx: number, field: keyof Variant, value: string | number) {
    setVariants(v => v.map((row, i) => i === idx ? { ...row, [field]: value } : row));
  }

  function removeVariantRow(idx: number) {
    const v = variants[idx];
    if (v._new) {
      setVariants(prev => prev.filter((_, i) => i !== idx));
    } else {
      setVariants(prev => prev.map((row, i) => i === idx ? { ...row, _deleted: true } : row));
    }
  }

  async function saveVariants(productId: number) {
    for (const v of variants) {
      if (v._deleted && v.id) {
        await deleteVariant(v.id);
      } else if (v._new && !v._deleted) {
        await addVariant(productId, { colorName: v.colorName, colorHex: v.colorHex, imageUrl: v.imageUrl || null });
      } else if (!v._new && !v._deleted && v.id) {
        await updateVariant(v.id, { colorName: v.colorName, colorHex: v.colorHex, imageUrl: v.imageUrl || null });
      }
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !price || !categoryId) {
      addToast('Nombre, Precio y Categoría son obligatorios', 'error');
      return;
    }
    setSaving(true);
    try {
      const body: Record<string, unknown> = {
        sku, name, subtitle: subtitle || null,
        description: description || null, price: parseFloat(price),
        material: material || null, weight: weight || null,
        capacity: capacity || null, dimensions: dimensions || null,
        hardware: hardware || null, tag: tag || null,
        images: images,
        categoryId: categoryId || null, active,
      };
      let productId: number;
      if (isEdit) {
        const p = await updateProduct(Number(id), body);
        productId = p.id;
        addToast('Producto actualizado');
      } else {
        const p = await createProduct(body);
        productId = p.id;
        addToast('Producto creado');
      }
      await saveVariants(productId);
      setTimeout(() => navigate('/admin/productos'), 800);
    } catch (e: any) {
      addToast(e.message || 'Error al guardar', 'error');
    } finally {
      setSaving(false);
    }
  }

  const visibleVariants = variants.filter(v => !v._deleted);

  if (loading) {
    return <div className="adm-loading-page"><div className="adm-spinner" />Cargando...</div>;
  }

  return (
    <>
      <div className="admin-page">
        <div className="admin-page__header">
          <div>
            <h1 className="admin-page__title">{isEdit ? 'Editar Producto' : 'Nuevo Producto'}</h1>
            <p className="admin-page__subtitle">{isEdit ? `Modificando ID #${id}` : 'Completá los datos del nuevo producto'}</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="adm-btn adm-btn-ghost" onClick={() => navigate('/admin/productos')}>
              Cancelar
            </button>
            <button
              id="admin-save-product-btn"
              className="adm-btn adm-btn-primary"
              onClick={handleSubmit}
              disabled={saving}
            >
              {saving ? <><div className="adm-spinner" style={{ width: 15, height: 15 }} />Guardando...</> : (
                <>{isEdit ? 'Guardar cambios' : 'Crear producto'}</>
              )}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="adm-form">

          {/* Información básica */}
          <div className="adm-form-section">
            <div className="adm-form-section__title">Información básica</div>
            <div className="adm-form-grid">
              <div className="adm-field">
                <label className="adm-label required">Nombre</label>
                <input id="field-name" className="adm-input" value={name} onChange={e => setName(e.target.value)} placeholder="Valija Tascani HARD" required />
              </div>
              {isEdit && (
                <div className="adm-field">
                  <label className="adm-label">SKU</label>
                  <input id="field-sku" className="adm-input" value={sku} readOnly title="El SKU se genera automáticamente al crear" style={{ opacity: 0.7 }} />
                </div>
              )}
              <div className={`adm-field ${isEdit ? 'full' : ''}`}>
                <label className="adm-label">Subtítulo</label>
                <input id="field-subtitle" className="adm-input" value={subtitle} onChange={e => setSubtitle(e.target.value)} placeholder="Carry-on rígida expandible" />
              </div>
              <div className="adm-field full">
                <label className="adm-label">Descripción</label>
                <textarea id="field-description" className="adm-textarea" value={description} onChange={e => setDescription(e.target.value)} placeholder="Descripción completa del producto..." rows={4} />
              </div>
            </div>
          </div>

          {/* Precio y clasificación */}
          <div className="adm-form-section">
            <div className="adm-form-section__title">Precio y clasificación</div>
            <div className="adm-form-grid cols-3">
              <div className="adm-field">
                <label className="adm-label required">Precio (ARS)</label>
                <input id="field-price" type="number" className="adm-input" value={price} onChange={e => setPrice(e.target.value)} placeholder="97000" min="0" step="100" required />
              </div>
              <div className="adm-field">
                <label className="adm-label required">Categoría</label>
                <select id="field-category" className="adm-select" value={categoryId} onChange={e => setCategoryId(e.target.value ? Number(e.target.value) : '')} required>
                  <option value="" disabled>Seleccione una categoría</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="adm-field">
                <label className="adm-label">Tag</label>
                <input id="field-tag" className="adm-input" value={tag} onChange={e => setTag(e.target.value)} placeholder="CARRY-ON, BOLSO, etc." />
              </div>
            </div>

            <div style={{ marginTop: 20 }}>
              <label className="adm-toggle">
                <input type="checkbox" checked={active} onChange={e => setActive(e.target.checked)} />
                <div className="adm-toggle__track">
                  <div className="adm-toggle__thumb" />
                </div>
                <span className="adm-toggle__label">
                  {active ? 'Producto activo (visible en tienda)' : 'Producto inactivo (oculto en tienda)'}
                </span>
              </label>
            </div>
          </div>

          {/* Especificaciones */}
          <div className="adm-form-section">
            <div className="adm-form-section__title">Especificaciones técnicas</div>
            <div className="adm-form-grid">
              <div className="adm-field">
                <label className="adm-label">Material</label>
                <input id="field-material" className="adm-input" value={material} onChange={e => setMaterial(e.target.value)} placeholder="100% Poliéster" />
              </div>
              <div className="adm-field">
                <label className="adm-label">Dimensiones</label>
                <input id="field-dimensions" className="adm-input" value={dimensions} onChange={e => setDimensions(e.target.value)} placeholder="42x32x12.5 cm" />
              </div>
              <div className="adm-field">
                <label className="adm-label">Peso</label>
                <input id="field-weight" className="adm-input" value={weight} onChange={e => setWeight(e.target.value)} placeholder="1.8 kg" />
              </div>
              <div className="adm-field">
                <label className="adm-label">Capacidad</label>
                <input id="field-capacity" className="adm-input" value={capacity} onChange={e => setCapacity(e.target.value)} placeholder="35L" />
              </div>
              <div className="adm-field full">
                <label className="adm-label">Hardware</label>
                <input id="field-hardware" className="adm-input" value={hardware} onChange={e => setHardware(e.target.value)} placeholder="Cerradura TSA, ruedas dobles 360°" />
              </div>
            </div>
          </div>

          {/* Imágenes */}
          <div className="adm-form-section">
            <div className="adm-form-section__title">Imágenes del Producto</div>
            <div className="adm-field">
              <div className="adm-image-uploader">
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 15 }}>
                  {images.map((img, idx) => (
                    <div key={img.id ?? idx} className="adm-image-preview__item" style={{ position: 'relative' }}>
                      <img src={img.url} alt={`Imagen ${idx + 1}`} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 6 }} />
                      <button
                        className="adm-image-preview__remove"
                        onClick={() => setImages(prev => prev.filter((_, i) => i !== idx))}
                        type="button"
                      >×</button>
                    </div>
                  ))}
                  {uploadingImg && (
                    <div className="adm-image-uploading" style={{ width: 80, height: 80 }}>
                      <div className="adm-spinner" />
                    </div>
                  )}
                </div>

                <div
                  ref={dropRef}
                  className="adm-image-drop"
                  onDragOver={e => { e.preventDefault(); dropRef.current?.classList.add('drag-over'); }}
                  onDragLeave={() => dropRef.current?.classList.remove('drag-over')}
                  onDrop={e => { dropRef.current?.classList.remove('drag-over'); onDrop(e); }}
                >
                  <input type="file" accept="image/*" multiple onChange={e => onFileChange(e)} />
                  <div className="adm-image-drop__icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21,15 16,10 5,21"/>
                    </svg>
                  </div>
                  <div className="adm-image-drop__label">
                    <span>Clic para subir</span> o arrastrá aquí
                  </div>
                  <div className="adm-image-drop__formats">JPG, PNG, WEBP · Máx 10MB</div>
                </div>
              </div>
            </div>
          </div>

          {/* Variantes */}
          <div className="adm-form-section" style={{ marginBottom: 0 }}>
            <div className="adm-form-section__title">Variantes de color y stock</div>
            <div className="adm-variants">
              {visibleVariants.length === 0 && (
                <div style={{ fontSize: 13, color: 'var(--adm-text-dim)', padding: '8px 0' }}>
                  Sin variantes. Agregá al menos una.
                </div>
              )}
              {variants.map((v, idx) => {
                if (v._deleted) return null;
                return (
                  <div key={idx} className="adm-variant-row" style={{ gridTemplateColumns: '48px 1fr 120px 40px' }}>
                    <input
                      type="color"
                      className="adm-variant-color-input"
                      value={v.colorHex || '#678832'}
                      onChange={e => updateVariantField(idx, 'colorHex', e.target.value)}
                      title="Color"
                    />
                    <input
                      className="adm-input"
                      placeholder="Nombre del color"
                      value={v.colorName}
                      onChange={e => updateVariantField(idx, 'colorName', e.target.value)}
                    />
                    <select
                      className="adm-select"
                      value={v.imageUrl}
                      onChange={e => updateVariantField(idx, 'imageUrl', e.target.value)}
                      style={{ fontSize: 11, maxWidth: 200 }}
                    >
                      <option value="">(Sin imagen)</option>
                      {images.map((img, i) => (
                        <option key={img.url} value={img.url}>
                          Imagen {i + 1}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="adm-btn adm-btn-danger adm-btn-sm adm-btn-icon"
                      onClick={() => removeVariantRow(idx)}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  </div>
                );
              })}
              <button type="button" className="adm-add-variant-btn" onClick={addVariantRow}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Agregar variante de color
              </button>
            </div>
          </div>

        </form>
      </div>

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
