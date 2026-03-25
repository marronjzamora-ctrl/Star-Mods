import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Product {
  id: number;
  name: string;
  cat: string;
  price: number;
  stock: number;
  active: boolean;
  badge: string;
  icon: string;
  imageUrl: string;
  desc: string;
  badgeColor: string;
}

interface ProductsContextType {
  products: Product[];
  categories: string[];
  addProduct: (p: Omit<Product, "id">) => void;
  updateProduct: (p: Product) => void;
  deleteProduct: (id: number) => void;
  toggleActive: (id: number) => void;
  addCategory: (name: string) => boolean;
  renameCategory: (oldName: string, newName: string) => boolean;
  deleteCategory: (name: string) => void;
}

const ProductsContext = createContext<ProductsContextType | null>(null);

const PRODUCTS_KEY = "starmods_products";
const CATS_KEY = "starmods_categories";

const DEFAULT_CATS = ["GTA V", "FiveM", "RedM", "ESX", "QBCore", "Scripts"];

function loadProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

function loadCategories(): string[] {
  try {
    const raw = localStorage.getItem(CATS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return DEFAULT_CATS;
}

function saveProducts(products: Product[]) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

function saveCategories(cats: string[]) {
  localStorage.setItem(CATS_KEY, JSON.stringify(cats));
}

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(loadProducts);
  const [categories, setCategories] = useState<string[]>(loadCategories);

  useEffect(() => { saveProducts(products); }, [products]);
  useEffect(() => { saveCategories(categories); }, [categories]);

  const addProduct = (p: Omit<Product, "id">) => {
    setProducts(prev => [{ ...p, id: Date.now() }, ...prev]);
  };

  const updateProduct = (p: Product) => {
    setProducts(prev => prev.map(x => x.id === p.id ? p : x));
  };

  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(x => x.id !== id));
  };

  const toggleActive = (id: number) => {
    setProducts(prev => prev.map(x => x.id === id ? { ...x, active: !x.active } : x));
  };

  const addCategory = (name: string): boolean => {
    const trimmed = name.trim();
    if (!trimmed || categories.some(c => c.toLowerCase() === trimmed.toLowerCase())) return false;
    setCategories(prev => [...prev, trimmed]);
    return true;
  };

  const renameCategory = (oldName: string, newName: string): boolean => {
    const trimmed = newName.trim();
    if (!trimmed || categories.some(c => c.toLowerCase() === trimmed.toLowerCase() && c !== oldName)) return false;
    setCategories(prev => prev.map(c => c === oldName ? trimmed : c));
    setProducts(prev => prev.map(p => p.cat === oldName ? { ...p, cat: trimmed } : p));
    return true;
  };

  const deleteCategory = (name: string) => {
    setCategories(prev => prev.filter(c => c !== name));
  };

  return (
    <ProductsContext.Provider value={{ products, categories, addProduct, updateProduct, deleteProduct, toggleActive, addCategory, renameCategory, deleteCategory }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be used inside ProductsProvider");
  return ctx;
}
