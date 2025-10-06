import { writable, derived } from 'svelte/store';

// LocalStorage key
const STORAGE_KEY = 'ecommerce_products';

// Main products store with localStorage persistence
function createProductsStore() {
  // Check if we're in browser environment
  const isBrowser = typeof window !== 'undefined';
  
  // Load from localStorage or use empty array
  const storedProducts = isBrowser ? localStorage.getItem(STORAGE_KEY) : null;
  const initialValue = storedProducts ? JSON.parse(storedProducts) : [];

  // Initial sample data (only used if localStorage is empty)
  const initialProducts = [
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      description: 'High-quality wireless headphones with noise cancellation and premium sound quality. Perfect for music lovers and professionals.',
      price: 299.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      category: 'Electronics',
      stock: 45,
      rating: 4.5,
      reviews: 128,
      featured: true,
      createdAt: new Date('2024-01-15').toISOString()
    },
    {
      id: 2,
      name: 'Smart Watch Pro',
      description: 'Advanced smartwatch with health tracking, GPS, and water resistance. Stay connected and healthy.',
      price: 399.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      category: 'Electronics',
      stock: 30,
      rating: 4.8,
      reviews: 256,
      featured: true,
      createdAt: new Date('2024-01-20').toISOString()
    },
    {
      id: 3,
      name: 'Laptop Stand Aluminum',
      description: 'Ergonomic aluminum laptop stand with adjustable height. Improve your posture and workspace.',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
      category: 'Accessories',
      stock: 100,
      rating: 4.3,
      reviews: 89,
      featured: false,
      createdAt: new Date('2024-02-01').toISOString()
    },
    {
      id: 4,
      name: 'Mechanical Keyboard RGB',
      description: 'Premium mechanical keyboard with RGB lighting and customizable keys. Perfect for gaming and typing.',
      price: 159.99,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
      category: 'Electronics',
      stock: 60,
      rating: 4.7,
      reviews: 342,
      featured: true,
      createdAt: new Date('2024-02-10').toISOString()
    },
    {
      id: 5,
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse with precision tracking. Comfortable for all-day use.',
      price: 39.99,
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
      category: 'Accessories',
      stock: 150,
      rating: 4.2,
      reviews: 156,
      featured: false,
      createdAt: new Date('2024-02-15').toISOString()
    },
    {
      id: 6,
      name: 'USB-C Hub 7-in-1',
      description: 'Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader. Essential for modern laptops.',
      price: 69.99,
      image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500',
      category: 'Accessories',
      stock: 80,
      rating: 4.6,
      reviews: 234,
      featured: false,
      createdAt: new Date('2024-02-20').toISOString()
    },
    {
      id: 7,
      name: 'Portable SSD 1TB',
      description: 'Fast and reliable portable SSD with 1TB storage. Perfect for backup and data transfer.',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=500',
      category: 'Storage',
      stock: 40,
      rating: 4.9,
      reviews: 189,
      featured: true,
      createdAt: new Date('2024-03-01').toISOString()
    },
    {
      id: 8,
      name: 'Webcam 4K Ultra HD',
      description: '4K webcam with auto-focus and built-in microphone. Perfect for video calls and streaming.',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=500',
      category: 'Electronics',
      stock: 55,
      rating: 4.4,
      reviews: 167,
      featured: false,
      createdAt: new Date('2024-03-05').toISOString()
    }
  ];

  // Create writable store
  const { subscribe, set, update } = writable(initialValue.length > 0 ? initialValue : initialProducts);

  // Save to localStorage whenever store updates
  const saveToLocalStorage = (products) => {
    if (isBrowser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    }
  };

  // Custom set that also saves to localStorage
  const customSet = (products) => {
    set(products);
    saveToLocalStorage(products);
  };

  // Custom update that also saves to localStorage
  const customUpdate = (updater) => {
    update(products => {
      const newProducts = updater(products);
      saveToLocalStorage(newProducts);
      return newProducts;
    });
  };

  // Initialize localStorage if empty
  if (isBrowser && !storedProducts) {
    saveToLocalStorage(initialProducts);
  }

  return {
    subscribe,
    
    // Add new product
    addProduct: (product) => {
      customUpdate(products => {
        const newProduct = {
          ...product,
          id: Math.max(...products.map(p => p.id), 0) + 1,
          createdAt: new Date().toISOString()
        };
        return [...products, newProduct];
      });
    },

    // Update existing product
    updateProduct: (id, updatedProduct) => {
      customUpdate(products => 
        products.map(product => 
          product.id === id ? { ...product, ...updatedProduct } : product
        )
      );
    },

    // Delete product
    deleteProduct: (id) => {
      customUpdate(products => products.filter(product => product.id !== id));
    },

    // Get product by ID
    getProductById: (id) => {
      let product = null;
      subscribe(products => {
        product = products.find(p => p.id === parseInt(id));
      })();
      return product;
    },

    // Update stock
    updateStock: (id, quantity) => {
      customUpdate(products =>
        products.map(product =>
          product.id === id
            ? { ...product, stock: Math.max(0, product.stock + quantity) }
            : product
        )
      );
    },

    // Set all products
    setProducts: (newProducts) => customSet(newProducts),

    // Reset to initial
    reset: () => customSet(initialProducts),

    // Clear localStorage
    clearStorage: () => {
      if (isBrowser) {
        localStorage.removeItem(STORAGE_KEY);
      }
      customSet(initialProducts);
    }
  };
}

export const products = createProductsStore();

// Derived stores for filtering and sorting
export const categories = derived(products, $products => {
  const cats = new Set($products.map(p => p.category));
  return ['All', ...Array.from(cats)];
});

export const featuredProducts = derived(products, $products =>
  $products.filter(p => p.featured).slice(0, 4)
);

export const productsByCategory = (category) => derived(products, $products => {
  if (!category || category === 'All') return $products;
  return $products.filter(p => p.category === category);
});

// Loading and error states
export const loading = writable(false);
export const error = writable(null);