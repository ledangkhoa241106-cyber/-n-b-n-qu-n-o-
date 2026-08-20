import { createContext, useState, useEffect, useContext } from 'react';

const StoreContext = createContext();

export function useStore() {
  return useContext(StoreContext);
}

export function StoreProvider({ children }) {
  // Auth state
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('fashion_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Cart state
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('fashion_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Orders state
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('fashion_orders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // Reviews state
  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem('fashion_reviews');
    return savedReviews ? JSON.parse(savedReviews) : [];
  });

  // Leads state
  const [leads, setLeads] = useState(() => {
    const savedLeads = localStorage.getItem('fashion_leads');
    return savedLeads ? JSON.parse(savedLeads) : [];
  });

  // Persist state changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('fashion_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('fashion_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('fashion_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('fashion_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('fashion_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('fashion_leads', JSON.stringify(leads));
  }, [leads]);

  // Sync orders/user when admin updates from another tab
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'fashion_orders') {
        setOrders(e.newValue ? JSON.parse(e.newValue) : []);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Actions
  const login = (username, password) => {
    const customers = JSON.parse(localStorage.getItem('fashion_customers') || '[]');
    const found = customers.find(c => c.username === username && c.password === password);
    if (found) {
      if (found.blocked) {
        return { success: false, message: 'Tài khoản của bạn đã bị khoá bởi admin.' };
      }
      setUser(found);
      return { success: true };
    }
    // Fallback for demo: accept any credentials
    if (username && password) {
      const newUser = { username, name: username, verified: false, blocked: false, createdAt: new Date().toISOString() };
      setUser(newUser);
      return { success: true };
    }
    return { success: false, message: 'Vui lòng nhập tên đăng nhập và mật khẩu.' };
  };

  const register = (username, password, name) => {
    const customers = JSON.parse(localStorage.getItem('fashion_customers') || '[]');
    if (customers.find(c => c.username === username)) {
      return { success: false, message: 'Tên đăng nhập đã tồn tại.' };
    }
    if (username && password) {
      const newUser = {
        username,
        password,
        name: name || username,
        verified: false,
        blocked: false,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem('fashion_customers', JSON.stringify([...customers, newUser]));
      setUser(newUser);
      return { success: true };
    }
    return { success: false, message: 'Đăng ký thất bại. Vui lòng thử lại.' };
  };

  const logout = () => setUser(null);

  const addToCart = (product, size, color, quantity = 1) => {
    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(
        item => item.id === product.id && item.size === size && item.color === color
      );
      if (existingItemIndex >= 0) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      }
      return [...prevCart, { ...product, size, color, quantity }];
    });
  };

  const removeFromCart = (index) => {
    setCart(prevCart => prevCart.filter((_, i) => i !== index));
  };

  const updateCartQuantity = (index, delta) => {
    setCart(prevCart => {
      const newCart = [...prevCart];
      if (newCart[index].quantity + delta > 0) {
        newCart[index].quantity += delta;
      }
      return newCart;
    });
  };

  const updateCartItemVariant = (index, newSize, newColor) => {
    setCart(prevCart => {
      const newCart = [...prevCart];
      newCart[index] = { ...newCart[index], size: newSize, color: newColor };
      return newCart;
    });
  };

  const clearCart = () => setCart([]);

  const placeOrder = (shippingInfo) => {
    if (cart.length === 0) return null;
    const newOrder = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toISOString(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      shippingInfo,
      customer: user
        ? { username: user.username, name: user.name }
        : { username: 'guest', name: 'Khách vãng lai' },
      status: 'processing',
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  const addReview = (productId, rating, comment, username) => {
    const newReview = {
      id: Math.random().toString(36).substr(2, 9),
      productId,
      rating,
      comment,
      username,
      date: new Date().toISOString()
    };
    setReviews(prev => [newReview, ...prev]);
  };

  const addLead = (name, email, message, score) => {
    const newLead = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      message,
      score,
      date: new Date().toISOString()
    };
    setLeads(prev => [newLead, ...prev]);
  };

  const value = {
    user, login, register, logout,
    cart, addToCart, removeFromCart, updateCartQuantity, updateCartItemVariant, clearCart,
    orders, placeOrder, setOrders, updateOrderStatus,
    reviews, addReview,
    leads, addLead
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
}
