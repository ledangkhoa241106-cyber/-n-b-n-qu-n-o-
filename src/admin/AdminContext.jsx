import { createContext, useState, useContext, useEffect, useCallback } from 'react';

const AdminContext = createContext();

export function useAdmin() {
  return useContext(AdminContext);
}

// Hardcoded admin credentials
const ADMIN_CREDENTIALS = { username: 'admin', password: 'admin123', name: 'Quản trị viên' };

export function AdminProvider({ children }) {
  const [adminUser, setAdminUser] = useState(() => {
    const saved = localStorage.getItem('fashion_admin_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);

  // Load data from localStorage (shared with front-end)
  const refreshData = useCallback(() => {
    const rawOrders = localStorage.getItem('fashion_orders');
    setOrders(rawOrders ? JSON.parse(rawOrders) : []);
    const rawCustomers = localStorage.getItem('fashion_customers');
    setCustomers(rawCustomers ? JSON.parse(rawCustomers) : []);
  }, []);

  useEffect(() => {
    refreshData();
    // Poll every 3s to catch new orders from frontend
    const interval = setInterval(refreshData, 3000);
    return () => clearInterval(interval);
  }, [refreshData]);

  useEffect(() => {
    if (adminUser) {
      localStorage.setItem('fashion_admin_user', JSON.stringify(adminUser));
    } else {
      localStorage.removeItem('fashion_admin_user');
    }
  }, [adminUser]);

  const adminLogin = (username, password) => {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      const admin = { username, name: ADMIN_CREDENTIALS.name, loginAt: new Date().toISOString() };
      localStorage.setItem('fashion_admin_user', JSON.stringify(admin)); // save immediately
      setAdminUser(admin);
      return { success: true };
    }
    return { success: false, message: 'Sai tên đăng nhập hoặc mật khẩu admin.' };
  };

  const adminLogout = () => {
    localStorage.removeItem('fashion_admin_user');
    setAdminUser(null);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    localStorage.setItem('fashion_orders', JSON.stringify(updated));
    setOrders(updated);
  };

  const verifyCustomer = (username) => {
    const updated = customers.map(c =>
      c.username === username ? { ...c, verified: true, blocked: false } : c
    );
    localStorage.setItem('fashion_customers', JSON.stringify(updated));
    setCustomers(updated);
  };

  const blockCustomer = (username) => {
    const updated = customers.map(c =>
      c.username === username ? { ...c, blocked: true, verified: false } : c
    );
    localStorage.setItem('fashion_customers', JSON.stringify(updated));
    setCustomers(updated);
  };

  const unblockCustomer = (username) => {
    const updated = customers.map(c =>
      c.username === username ? { ...c, blocked: false } : c
    );
    localStorage.setItem('fashion_customers', JSON.stringify(updated));
    setCustomers(updated);
  };

  // Stats
  const stats = {
    totalRevenue: orders.reduce((sum, o) => sum + (o.total || 0), 0),
    totalOrders: orders.length,
    totalCustomers: customers.length,
    pendingOrders: orders.filter(o => o.status === 'processing').length,
    shippingOrders: orders.filter(o => o.status === 'shipping').length,
    deliveredOrders: orders.filter(o => o.status === 'delivered').length,
    verifiedCustomers: customers.filter(c => c.verified).length,
    blockedCustomers: customers.filter(c => c.blocked).length,
  };

  const value = {
    adminUser, adminLogin, adminLogout,
    orders, customers,
    updateOrderStatus, verifyCustomer, blockCustomer, unblockCustomer,
    stats, refreshData,
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
}
