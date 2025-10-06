<script>
  import { TrendingUp, ShoppingCart, Users, Package } from 'lucide-svelte';
  
  export let stats = {
    revenue: { value: 0, change: 0, trend: 'up' },
    orders: { value: 0, change: 0, trend: 'up' },
    customers: { value: 0, change: 0, trend: 'up' },
    products: { value: 0, change: 0, trend: 'up' }
  };
  
  function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  }
</script>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  <!-- Revenue Card -->
  <div class="bg-white rounded-lg shadow p-6">
    <div class="flex items-center justify-between mb-4">
      <div class="p-3 bg-green-100 rounded-lg">
        <TrendingUp class="text-green-600" size={24} />
      </div>
      <span class="text-sm font-medium {stats.revenue.trend === 'up' ? 'text-green-600' : 'text-red-600'}">
        {stats.revenue.change > 0 ? '+' : ''}{stats.revenue.change}%
      </span>
    </div>
    <h3 class="text-gray-500 text-sm font-medium">Total Pendapatan</h3>
    <p class="text-2xl font-bold text-gray-900 mt-1">{formatPrice(stats.revenue.value)}</p>
  </div>
  
  <!-- Orders Card -->
  <div class="bg-white rounded-lg shadow p-6">
    <div class="flex items-center justify-between mb-4">
      <div class="p-3 bg-blue-100 rounded-lg">
        <ShoppingCart class="text-blue-600" size={24} />
      </div>
      <span class="text-sm font-medium {stats.orders.trend === 'up' ? 'text-green-600' : 'text-red-600'}">
        {stats.orders.change > 0 ? '+' : ''}{stats.orders.change}%
      </span>
    </div>
    <h3 class="text-gray-500 text-sm font-medium">Total Pesanan</h3>
    <p class="text-2xl font-bold text-gray-900 mt-1">{stats.orders.value}</p>
  </div>
  
  <!-- Customers Card -->
  <div class="bg-white rounded-lg shadow p-6">
    <div class="flex items-center justify-between mb-4">
      <div class="p-3 bg-purple-100 rounded-lg">
        <Users class="text-purple-600" size={24} />
      </div>
      <span class="text-sm font-medium {stats.customers.trend === 'up' ? 'text-green-600' : 'text-red-600'}">
        {stats.customers.change > 0 ? '+' : ''}{stats.customers.change}%
      </span>
    </div>
    <h3 class="text-gray-500 text-sm font-medium">Total Pelanggan</h3>
    <p class="text-2xl font-bold text-gray-900 mt-1">{stats.customers.value}</p>
  </div>
  
  <!-- Products Card -->
  <div class="bg-white rounded-lg shadow p-6">
    <div class="flex items-center justify-between mb-4">
      <div class="p-3 bg-yellow-100 rounded-lg">
        <Package class="text-yellow-600" size={24} />
      </div>
      <span class="text-sm font-medium {stats.products.trend === 'up' ? 'text-green-600' : 'text-red-600'}">
        {stats.products.change > 0 ? '+' : ''}{stats.products.change}%
      </span>
    </div>
    <h3 class="text-gray-500 text-sm font-medium">Total Produk</h3>
    <p class="text-2xl font-bold text-gray-900 mt-1">{stats.products.value}</p>
  </div>
</div>
