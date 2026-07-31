import api from './axiosInstance';
import type { Product, Category } from '../types';

export const productsApi = {
  getAll: (categorySlug?: string): Promise<Product[]> => {
    const params = categorySlug ? { categorySlug } : {};
    return api.get('/products', { params }).then(r => r.data);
  },

  getById: (id: number): Promise<Product> =>
    api.get(`/products/${id}`).then(r => r.data),
};

export const categoriesApi = {
  getAll: (): Promise<Category[]> =>
    api.get('/categories').then(r => r.data),

  getBySlug: (slug: string): Promise<Category> =>
    api.get(`/categories/slug/${slug}`).then(r => r.data),
};
