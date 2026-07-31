import { useAuthStore } from '../store/authStore';

const BASE = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/admin` : 'http://localhost:8080/api/admin';

function getHeaders(includeJson = true): HeadersInit {
  const token = useAuthStore.getState().token;
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (includeJson) headers['Content-Type'] = 'application/json';
  return headers;
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (res.status === 401 || res.status === 403) {
    useAuthStore.getState().logout();
    window.location.href = '/admin/login';
    throw new Error('No autorizado o sesión expirada');
  }
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Error ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

// ── Auth ─────────────────────────────────────────────────────────────

export async function login(username: string, password: string) {
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  return handleResponse<{ token: string; username: string }>(res);
}

// ── Products ──────────────────────────────────────────────────────────

export async function getAdminProducts() {
  const res = await fetch(`${BASE}/products`, { headers: getHeaders(false) });
  return handleResponse<any[]>(res);
}

export async function getAdminProduct(id: number) {
  const res = await fetch(`${BASE}/products/${id}`, { headers: getHeaders(false) });
  return handleResponse<any>(res);
}

export async function createProduct(data: Record<string, unknown>) {
  const res = await fetch(`${BASE}/products`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<any>(res);
}

export async function updateProduct(id: number, data: Record<string, unknown>) {
  const res = await fetch(`${BASE}/products/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<any>(res);
}

export async function toggleProduct(id: number) {
  const res = await fetch(`${BASE}/products/${id}/toggle`, {
    method: 'PATCH',
    headers: getHeaders(false),
  });
  return handleResponse<any>(res);
}

export async function deleteProduct(id: number) {
  const res = await fetch(`${BASE}/products/${id}`, {
    method: 'DELETE',
    headers: getHeaders(false),
  });
  return handleResponse<void>(res);
}

// ── Variants ──────────────────────────────────────────────────────────

export async function addVariant(productId: number, data: Record<string, unknown>) {
  const res = await fetch(`${BASE}/products/${productId}/variants`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<any>(res);
}

export async function updateVariant(variantId: number, data: Record<string, unknown>) {
  const res = await fetch(`${BASE}/variants/${variantId}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<any>(res);
}

export async function deleteVariant(variantId: number) {
  const res = await fetch(`${BASE}/variants/${variantId}`, {
    method: 'DELETE',
    headers: getHeaders(false),
  });
  return handleResponse<void>(res);
}

// ── Images ────────────────────────────────────────────────────────────

export async function uploadImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  const token = useAuthStore.getState().token;
  const res = await fetch(`${BASE}/images/upload`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  const data = await handleResponse<{ url: string }>(res);
  return data.url;
}
