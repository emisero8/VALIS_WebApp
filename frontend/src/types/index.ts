// VALIS API Types

export interface Category {
  id: number;
  slug: string;
  name: string;
  subtitle: string | null;
  description: string | null;
  createdAt: string;
}

export interface ProductImage {
  id: number;
  url: string;
}

export interface ProductVariant {
  id: number;
  colorName: string;
  colorHex: string | null;
  image: ProductImage | null;
  stock: number;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  subtitle: string | null;
  description: string | null;
  price: number;
  material: string | null;
  weight: string | null;
  capacity: string | null;
  dimensions: string | null;
  hardware: string | null;
  images: ProductImage[];
  tag: string | null;
  active: boolean;
  category: Category | null;
  variants: ProductVariant[];
  createdAt: string;
}

// Cart Types
export interface CartItem {
  product: Product;
  variant: ProductVariant | null;
  quantity: number;
}
