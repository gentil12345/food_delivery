import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const [cartLoading, setCartLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) fetchCart();
    else setCart({ items: [] });
  }, [user]);

  const fetchCart = async () => {
    try {
      setCartLoading(true);
      const { data } = await axios.get('/api/cart');
      setCart(data);
    } catch (err) {
      console.error(err);
    } finally {
      setCartLoading(false);
    }
  };

  const addToCart = async (foodId, quantity = 1) => {
    const { data } = await axios.post('/api/cart', { foodId, quantity });
    setCart(data);
    return data;
  };

  const updateCartItem = async (foodId, quantity) => {
    const { data } = await axios.put(`/api/cart/${foodId}`, { quantity });
    setCart(data);
  };

  const removeFromCart = async (foodId) => {
    const { data } = await axios.delete(`/api/cart/${foodId}`);
    setCart(data);
  };

  const clearCart = async () => {
    await axios.delete('/api/cart/clear');
    setCart({ items: [] });
  };

  const cartCount = cart?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  const cartTotal = cart?.items?.reduce((acc, item) => {
    const price = item.food?.price || 0;
    return acc + price * item.quantity;
  }, 0) || 0;

  return (
    <CartContext.Provider value={{
      cart,
      cartLoading,
      cartCount,
      cartTotal,
      fetchCart,
      addToCart,
      updateCartItem,
      removeFromCart,
      clearCart,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
