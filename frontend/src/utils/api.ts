import axiosInstance from './axios';

const API_BASE_URL = '/api';

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  category: {
    _id: string;
    name: string;
    slug: string;
  };
  price: number;
  compareAtPrice?: number;
  images: string[];
  gender: 'Men' | 'Women' | 'Unisex' | 'Kids';
  frameType: string;
  frameShape?: string;
  frameMaterial?: string;
  color: string;
  brand: string;
  inStock: boolean;
  stockQuantity: number;
  rating: number;
  numReviews: number;
  uvProtection?: boolean;
  polarized?: boolean;
  blueLightFilter?: boolean;
  featured?: boolean;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  subcategories?: Array<{ name: string; slug: string }>;
}

export interface CartItem {
  _id: string;
  product: Product;
  quantity: number;
  price: number;
}

export interface Cart {
  _id: string;
  user: string;
  items: CartItem[];
  totalPrice: number;
}

// Products
export const getProducts = async (params?: {
  uvProtection?: boolean;
  polarized?: boolean;
  category?: string;
  gender?: string;
  frameType?: string;
  frameShape?: string;
  frameMaterial?: string;
  color?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  featured?: boolean;
  sort?: string;
  page?: number;
  limit?: number;
}) => {
  const response = await axiosInstance.get(`${API_BASE_URL}/products`, { params });
  return response.data;
};

export const getProduct = async (id: string) => {
  const response = await axiosInstance.get(`${API_BASE_URL}/products/${id}`);
  return response.data;
};

// Categories
export const getCategories = async () => {
  const response = await axiosInstance.get(`${API_BASE_URL}/categories`);
  return response.data;
};

export const getCategory = async (id: string) => {
  const response = await axiosInstance.get(`${API_BASE_URL}/categories/${id}`);
  return response.data;
};

// Cart
export const getCart = async () => {
  const response = await axiosInstance.get(`${API_BASE_URL}/cart`);
  return response.data;
};

export const addToCart = async (productId: string, quantity: number = 1) => {
  const response = await axiosInstance.post(`${API_BASE_URL}/cart`, { productId, quantity });
  return response.data;
};

export const updateCartItem = async (itemId: string, quantity: number) => {
  const response = await axiosInstance.put(`${API_BASE_URL}/cart/${itemId}`, { quantity });
  return response.data;
};

export const removeFromCart = async (itemId: string) => {
  const response = await axiosInstance.delete(`${API_BASE_URL}/cart/${itemId}`);
  return response.data;
};

export const clearCart = async () => {
  const response = await axiosInstance.delete(`${API_BASE_URL}/cart`);
  return response.data;
};

// Orders
export const createOrder = async (orderData: {
  shippingAddress: any;
  paymentMethod: string;
  shippingPrice?: number;
  taxPrice?: number;
}) => {
  const response = await axiosInstance.post(`${API_BASE_URL}/orders`, orderData);
  return response.data;
};

export const getOrders = async () => {
  const response = await axiosInstance.get(`${API_BASE_URL}/orders`);
  return response.data;
};

// Eye Test
export const bookEyeTest = async (eyeTestData: FormData) => {
  const response = await axiosInstance.post(`${API_BASE_URL}/eye-test`, eyeTestData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getEyeTests = async () => {
  const response = await axiosInstance.get(`${API_BASE_URL}/eye-test`);
  return response.data;
};

