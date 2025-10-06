# My E-Commerce Platform

Aplikasi e-commerce full-featured yang dibangun menggunakan Svelte 5, Vite, dan Tailwind CSS 4. Platform ini mencakup storefront pelanggan dan panel admin yang lengkap.

## 🚀 Fitur Utama

### Frontend (Customer-facing)
- **Homepage** - Tampilan landing page dengan featured products
- **Shop** - Katalog produk dengan filter dan pencarian
- **Product Detail** - Informasi lengkap produk dengan gambar gallery
- **Shopping Cart** - Keranjang belanja interaktif
- **Checkout** - Proses checkout dengan form pengiriman dan pembayaran
- **Order Confirmation** - Halaman konfirmasi pesanan dengan tracking status

### Admin Panel
- **Dashboard** - Ringkasan statistik bisnis (revenue, orders, customers, products)
- **Product Management** - CRUD produk dengan modal form
- **Order Management** - Kelola dan track pesanan pelanggan
- **Customer Management** - Manajemen data pelanggan
- **Settings** - Pengaturan toko (info, pembayaran, pengiriman, notifikasi)

## 🛠️ Tech Stack

- **Framework**: Svelte 5.39
- **Build Tool**: Vite 7.1
- **Styling**: Tailwind CSS 4.1
- **Icons**: Lucide Svelte
- **Routing**: svelte-spa-router
- **HTTP Client**: Axios
- **Validation**: Yup
- **Form Handling**: svelte-forms-lib
- **Date Formatting**: date-fns

## 📁 Struktur Proyek

```
my-ecommerce/
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   ├── frontend/          # Komponen UI frontend
│   │   │   └── admin/             # Komponen UI admin
│   │   ├── layouts/
│   │   │   └── AdminLayout.svelte  # Layout wrapper admin
│   │   ├── stores/                 # State management
│   │   ├── api/                    # API client
│   │   └── utils/                  # Helper functions
│   ├── routes/
│   │   ├── frontend/              # Halaman customer
│   │   └── admin/                 # Halaman admin
│   ├── App.svelte
│   ├── main.js
│   └── app.css
├── package.json
└── vite.config.js
```

## 🚦 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Routing

### Frontend Routes
- `/` - Homepage
- `/shop` - Shop page
- `/product/:id` - Product detail
- `/cart` - Shopping cart
- `/checkout` - Checkout
- `/order-confirmation` - Order confirmation

### Admin Routes
- `/admin` - Dashboard
- `/admin/products` - Products
- `/admin/orders` - Orders
- `/admin/customers` - Customers
- `/admin/settings` - Settings

### 🔐 Akses Admin Panel

Tersedia beberapa cara untuk mengakses Admin Panel:

1. **Navbar** - Button "Admin" di header (Desktop & Mobile)
2. **Footer** - Link "🔐 Admin Panel" di bagian Quick Links
3. **Homepage** - Floating Action Button di pojok kanan bawah
4. **Direct URL** - Langsung ke `/admin`

Dari Admin Panel, klik **"Back to Store"** di sidebar untuk kembali ke halaman customer.

## 💾 State Management

```javascript
// Cart Store
import { cart, cartTotal, cartCount } from './lib/stores/cart';
cart.addItem(product, quantity);
cart.removeItem(productId);
cart.updateQuantity(productId, newQuantity);
cart.clear();

// Auth Store
import { auth } from './lib/stores/auth';
auth.login(user);
auth.logout();
auth.checkAuth();
```

## 🎨 Custom Tailwind Classes

- `.btn-primary` - Primary button
- `.btn-secondary` - Secondary button
- `.input-field` - Form input
- `.card` - Card container

## 📡 API Integration

```javascript
import { productsAPI, ordersAPI, authAPI } from './lib/api/client';

const products = await productsAPI.getAll();
const product = await productsAPI.getById(id);
await productsAPI.create(productData);
```

## 🔧 Environment Variables

```env
VITE_API_URL=http://localhost:3000/api
```

## 📝 Features

✅ Responsive design  
✅ Shopping cart dengan real-time updates  
✅ Product search & filtering  
✅ Admin dashboard dengan statistics  
✅ Product management (CRUD)  
✅ Order tracking  
✅ Customer management  
✅ Settings page  
✅ Form validation  
✅ Mock data untuk demo  

## 📄 License

MIT License

---

**Catatan**: Proyek ini menggunakan mock data. Untuk production, integrasikan dengan backend API yang sebenarnya.
