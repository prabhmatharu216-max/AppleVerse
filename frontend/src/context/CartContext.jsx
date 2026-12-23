import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(undefined);

const CART_STORAGE_KEY = 'appleverse_cart_items_v1';

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cartItems]);

  const addToCart = (product, quantity = 1, config = {}) => {
    const color = config.color || (product.colors?.[0]?.name ?? 'Default');
    const storage = config.storage || (product.storageOptions?.[0] ?? '');
    const ram = config.ram || (product.ramOptions?.[0] ?? '');
    const processor = config.processor || (product.processorOptions?.[0] ?? '');

    const cartItemId = `${product.id}-${color}-${storage}-${ram}-${processor}`.replace(/\s+/g, '-').toLowerCase();

    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.id === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        const newItem = {
          id: cartItemId,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
          color,
          storage: storage || undefined,
          ram: ram || undefined,
          processor: processor || undefined,
        };
        return [...prev, newItem];
      }
    });
  };

  const removeFromCart = (cartItemId) => {
    setCartItems(prev => prev.filter(item => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems(prev =>
      prev.map(item => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const itemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 5000 || subtotal === 0 ? 0 : 500;
  const estimatedTax = Math.round(subtotal * 0.18);
  const total = Math.round(subtotal + shipping + estimatedTax);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        itemsCount,
        subtotal,
        shipping,
        estimatedTax,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
