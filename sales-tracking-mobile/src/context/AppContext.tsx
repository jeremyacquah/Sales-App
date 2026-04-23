import React, { createContext, useState, useContext, useEffect } from 'react';

const API_URL = 'http://192.168.100.124:5000/api';

export type Product = {
  id: string;
  name: string;
  code: string;
  category: string;
  price: string;
};

export type Sale = {
  id: string;
  productId: string;
  productName: string;
  quantity: string;
  totalAmount: string;
  customerName: string;
  customerPhone: string;
  date: string;
};

type AppContextType = {
  products: Product[];
  addProduct: (product: Product) => Promise<void>;
  sales: Sale[];
  addSale: (sale: Sale) => Promise<void>;
  enquiries: any[];
  addEnquiry: (enquiry: any) => void;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  user: any;
};

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts();
      fetchSales();
    }
  }, [isAuthenticated]);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const fetchSales = async () => {
    try {
      const res = await fetch(`${API_URL}/sales`);
      const data = await res.json();
      setSales(data);
    } catch (err) {
      console.error("Error fetching sales:", err);
    }
  };

  const addProduct = async (product: Product) => {
    try {
      const res = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });
      const newProduct = await res.json();
      setProducts((prev) => [...prev, newProduct]);
    } catch (err) {
      console.error("Error adding product:", err);
    }
  };

  const addSale = async (sale: Sale) => {
    try {
      const res = await fetch(`${API_URL}/sales`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sale)
      });
      const newSale = await res.json();
      setSales((prev) => [...prev, newSale]);
    } catch (err) {
      console.error("Error adding sale:", err);
    }
  };

  const addEnquiry = (enquiry: any) => {
    setEnquiries((prev) => [...prev, enquiry]);
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        setUser(data.user);
        setIsAuthenticated(true);
        return true;
      } else {
        alert(data.message || 'Login failed');
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Network error during login');
      return false;
    }
  };

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name })
      });
      const data = await res.json();
      
      if (res.ok) {
        // Automatically log them in after registration
        return await login(email, password);
      } else {
        alert(data.message || 'Registration failed');
        return false;
      }
    } catch (error) {
      console.error('Register error:', error);
      alert('Network error during registration');
      return false;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AppContext.Provider value={{ 
      products, addProduct, 
      sales, addSale, 
      enquiries, addEnquiry,
      isAuthenticated, login, logout, register, user
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
