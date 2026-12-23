
import api from "./api";

// Interface untuk struktur data produk
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  stock: number;
  brand?: string;
}

// Interface untuk respons API
export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

// Mengambil semua produk
export const getProducts = async (): Promise<ProductResponse> => {
  const response = await api.get<ProductResponse>("/products");
  return response.data;
};

// Mengambil detail produk
export const getProductById = async (
  id: number
): Promise<Product> => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};

// Menambahkan produk
export const addProduct = async (
  data: Partial<Product>
) => {
  const response = await api.post("/products/add", data);
  return response.data;
};

// Mengedit produk
export const updateProduct = async (
  id: number,
  data: Partial<Product>
) => {
  const response = await api.put(`/products/${id}`, data);
  return response.data;
};

// Menghapus produk
export const deleteProduct = async (id: number) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};
