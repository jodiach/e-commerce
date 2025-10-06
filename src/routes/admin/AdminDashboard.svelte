<script>
  import { onMount } from 'svelte';
  import AdminLayout from '../../lib/layouts/AdminLayout.svelte';
  import { products } from '../../lib/stores/products';
  import { orders } from '../../lib/stores/orders';
  import { formatCurrency } from '../../lib/utils/formatters';
  import { 
    TrendingUp, 
    Users, 
    ShoppingCart, 
    DollarSign,
    ArrowUp,
    ArrowDown 
  } from 'lucide-svelte';

  let recentOrders = [];

  onMount(() => {
    // Get recent orders from store
    const unsubscribe = orders.subscribe(allOrders => {
      recentOrders = allOrders.slice(0, 4);
    });

    return unsubscribe;
  });

  // Calculate stats from stores
  $: stats = {
    revenue: { 
      value: $orders.reduce((sum, order) => sum + order.total, 0), 
      change: 12.5, 
      trend: 'up' 
    },
    orders: { 
      value: $orders.length, 
      change: 8.2, 
      trend: 'up' 
    },
    customers: { 
      value: new Set($orders.map(o => o.customerEmail)).size, 
      change: -3.1, 
      trend: 'down' 
    },
    products: { 
      value: $products.length, 
      change: 5.4, 
      trend: 'up' 
    }
  };

  // Calculate top products based on featured and rating
  $: topProducts = $products
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 3)
    .map(p => ({
      name: p.name,
      sold: p.reviews || 0,
      revenue: p.price * (p.reviews || 0)
    }));

  function getStatusColor(status) {
    const colors = {
      completed: 'bg-green-100 text-green-800',
      processing: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  }
</script>

<AdminLayout>
  <div class="p-6 space-y-6">
    <!-- Page Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
      <p class="text-gray-600 mt-1">Selamat datang kembali! Berikut ringkasan bisnis Anda.</p>
    </div>

  <!-- Stats Grid -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    <!-- Revenue Card -->
    <div class="bg-white rounded-lg shadow p-6">
      <div class="flex items-center justify-between mb-4">
        <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
          <DollarSign class="text-blue-600" size={24} />
        </div>
        <div class="flex items-center space-x-1 text-sm {stats.revenue.trend === 'up' ? 'text-green-600' : 'text-red-600'}">
          <svelte:component this={stats.revenue.trend === 'up' ? ArrowUp : ArrowDown} size={16} />
          <span>{Math.abs(stats.revenue.change)}%</span>
        </div>
      </div>
      <h3 class="text-2xl font-bold text-gray-900">{formatCurrency(stats.revenue.value)}</h3>
      <p class="text-gray-600 text-sm mt-1">Total Revenue</p>
    </div>

    <!-- Orders Card -->
    <div class="bg-white rounded-lg shadow p-6">
      <div class="flex items-center justify-between mb-4">
        <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
          <ShoppingCart class="text-green-600" size={24} />
        </div>
        <div class="flex items-center space-x-1 text-sm text-green-600">
          <ArrowUp size={16} />
          <span>{stats.orders.change}%</span>
        </div>
      </div>
      <h3 class="text-2xl font-bold text-gray-900">{stats.orders.value.toLocaleString()}</h3>
      <p class="text-gray-600 text-sm mt-1">Total Orders</p>
    </div>

    <!-- Customers Card -->
    <div class="bg-white rounded-lg shadow p-6">
      <div class="flex items-center justify-between mb-4">
        <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
          <Users class="text-purple-600" size={24} />
        </div>
        <div class="flex items-center space-x-1 text-sm text-red-600">
          <ArrowDown size={16} />
          <span>{Math.abs(stats.customers.change)}%</span>
        </div>
      </div>
      <h3 class="text-2xl font-bold text-gray-900">{stats.customers.value.toLocaleString()}</h3>
      <p class="text-gray-600 text-sm mt-1">Total Customers</p>
    </div>

    <!-- Products Card -->
    <div class="bg-white rounded-lg shadow p-6">
      <div class="flex items-center justify-between mb-4">
        <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
          <TrendingUp class="text-orange-600" size={24} />
        </div>
        <div class="flex items-center space-x-1 text-sm text-green-600">
          <ArrowUp size={16} />
          <span>{stats.products.change}%</span>
        </div>
      </div>
      <h3 class="text-2xl font-bold text-gray-900">{stats.products.value.toLocaleString()}</h3>
      <p class="text-gray-600 text-sm mt-1">Total Products</p>
    </div>
  </div>

  <!-- Recent Orders & Top Products -->
  <div class="grid lg:grid-cols-2 gap-6">
    <!-- Recent Orders -->
    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200">
        <h2 class="text-xl font-bold">Pesanan Terbaru</h2>
      </div>
      <div class="p-6">
        <div class="space-y-4">
          {#each recentOrders as order}
            <div class="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div>
                <p class="font-semibold text-gray-900">{order.id}</p>
                <p class="text-sm text-gray-600">{order.customerName || order.customerEmail}</p>
              </div>
              <div class="text-right">
                <p class="font-semibold text-gray-900">{formatCurrency(order.total)}</p>
                <span class="inline-block px-2 py-1 text-xs font-medium rounded-full {getStatusColor(order.status)} capitalize">
                  {order.status}
                </span>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>

    <!-- Top Products -->
    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200">
        <h2 class="text-xl font-bold">Produk Terlaris</h2>
      </div>
      <div class="p-6">
        <div class="space-y-4">
          {#each topProducts as product, i}
            <div class="flex items-center space-x-4">
              <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">
                {i + 1}
              </div>
              <div class="flex-1">
                <p class="font-semibold text-gray-900">{product.name}</p>
                <p class="text-sm text-gray-600">{product.sold} reviews</p>
              </div>
              <div class="text-right">
                <p class="font-semibold text-gray-900">{formatCurrency(product.revenue)}</p>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
  </div>
</AdminLayout>