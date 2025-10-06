import { writable } from 'svelte/store';

// LocalStorage key
const STORAGE_KEY = 'ecommerce_orders';

// Main orders store with localStorage persistence
function createOrdersStore() {
  // Check if we're in browser environment
  const isBrowser = typeof window !== 'undefined';
  
  // Load from localStorage or use empty array
  const storedOrders = isBrowser ? localStorage.getItem(STORAGE_KEY) : null;
  const initialValue = storedOrders ? JSON.parse(storedOrders) : [];

  // Initial sample data (only used if localStorage is empty)
  const initialOrders = [
    {
      id: '#ORD-001',
      customer: 'John Doe',
      email: 'john@example.com',
      phone: '08123456789',
      address: 'Jl. Sudirman No. 123, Jakarta',
      items: [
        { name: 'Premium Wireless Headphones', quantity: 1, price: 299.99 },
        { name: 'Wireless Mouse', quantity: 2, price: 39.99 }
      ],
      total: 379.97,
      status: 'completed',
      date: new Date('2025-10-06'),
      paymentMethod: 'transfer',
      shippingFee: 15000
    },
    {
      id: '#ORD-002',
      customer: 'Jane Smith',
      email: 'jane@example.com',
      phone: '08198765432',
      address: 'Jl. Thamrin No. 456, Jakarta',
      items: [
        { name: 'Smart Watch Pro', quantity: 1, price: 399.99 }
      ],
      total: 399.99,
      status: 'processing',
      date: new Date('2025-10-06'),
      paymentMethod: 'cod',
      shippingFee: 0
    },
    {
      id: '#ORD-003',
      customer: 'Bob Wilson',
      email: 'bob@example.com',
      phone: '08134567890',
      address: 'Jl. Gatot Subroto No. 789, Jakarta',
      items: [
        { name: 'Laptop Stand Aluminum', quantity: 1, price: 49.99 }
      ],
      total: 49.99,
      status: 'pending',
      date: new Date('2025-10-05'),
      paymentMethod: 'transfer',
      shippingFee: 10000
    },
    {
      id: '#ORD-004',
      customer: 'Alice Brown',
      email: 'alice@example.com',
      phone: '08145678901',
      address: 'Jl. Malioboro No. 321, Yogyakarta',
      items: [
        { name: 'Mechanical Keyboard RGB', quantity: 1, price: 159.99 },
        { name: 'USB-C Hub 7-in-1', quantity: 1, price: 69.99 }
      ],
      total: 229.98,
      status: 'completed',
      date: new Date('2025-10-05'),
      paymentMethod: 'ewallet',
      shippingFee: 0
    },
    {
      id: '#ORD-005',
      customer: 'Charlie Davis',
      email: 'charlie@example.com',
      phone: '08156789012',
      address: 'Jl. Braga No. 654, Bandung',
      items: [
        { name: 'Portable SSD 1TB', quantity: 1, price: 129.99 }
      ],
      total: 129.99,
      status: 'cancelled',
      date: new Date('2025-10-04'),
      paymentMethod: 'transfer',
      shippingFee: 15000
    }
  ];

  const { subscribe, set, update } = writable(initialValue);

  // Save to localStorage whenever store updates
  const saveToLocalStorage = (orders) => {
    if (isBrowser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    }
  };

  // Custom set that also saves to localStorage
  const customSet = (orders) => {
    set(orders);
    saveToLocalStorage(orders);
  };

  // Custom update that also saves to localStorage
  const customUpdate = (updater) => {
    update(current => {
      const newOrders = updater(current);
      saveToLocalStorage(newOrders);
      return newOrders;
    });
  };

  // Initialize localStorage if empty
  if (isBrowser && !storedOrders) {
    saveToLocalStorage(initialOrders);
    set(initialOrders);
  }

  return {
    subscribe,
    set: customSet,
    update: customUpdate
  };
}

export const orders = createOrdersStore();
export const loading = writable(false);
export const error = writable(null);

export async function fetchOrders() {
  loading.set(true);
  error.set(null);
  
  try {
    // Simulasi API call
    const response = await fetch('/api/orders');
    const data = await response.json();
    orders.set(data);
  } catch (err) {
    error.set(err.message);
  } finally {
    loading.set(false);
  }
}

export async function createOrder(orderData) {
  loading.set(true);
  error.set(null);
  
  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(orderData)
    });
    
    const data = await response.json();
    
    // Update orders list
    orders.update(items => [...items, data]);
    
    return { success: true, data };
  } catch (err) {
    error.set(err.message);
    return { success: false, error: err.message };
  } finally {
    loading.set(false);
  }
}

export async function updateOrderStatus(orderId, status) {
  loading.set(true);
  error.set(null);
  
  try {
    const response = await fetch(`/api/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status })
    });
    
    const data = await response.json();
    
    // Update orders list
    orders.update(items => 
      items.map(item => item.id === orderId ? data : item)
    );
    
    return { success: true, data };
  } catch (err) {
    error.set(err.message);
    return { success: false, error: err.message };
  } finally {
    loading.set(false);
  }
}
