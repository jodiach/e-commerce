<script>
  import { Package, DollarSign, TrendingUp, AlertCircle } from 'lucide-svelte';
  
  export let products = [];
  
  let stats = {
    total: products.length,
    active: products.filter(p => p.status === 'active').length,
    lowStock: products.filter(p => p.stock < 10).length,
    totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0)
  };
  
  function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  }
</script>

<div class="space-y-6">
  <!-- Stats Cards -->
  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
    <div class="bg-blue-50 rounded-lg p-4 border border-blue-200">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-blue-800 text-sm font-medium">Total Produk</p>
          <p class="text-2xl font-bold text-blue-900 mt-1">{stats.total}</p>
        </div>
        <Package class="text-blue-600" size={32} />
      </div>
    </div>
    
    <div class="bg-green-50 rounded-lg p-4 border border-green-200">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-green-800 text-sm font-medium">Produk Aktif</p>
          <p class="text-2xl font-bold text-green-900 mt-1">{stats.active}</p>
        </div>
        <TrendingUp class="text-green-600" size={32} />
      </div>
    </div>
    
    <div class="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-yellow-800 text-sm font-medium">Stok Rendah</p>
          <p class="text-2xl font-bold text-yellow-900 mt-1">{stats.lowStock}</p>
        </div>
        <AlertCircle class="text-yellow-600" size={32} />
      </div>
    </div>
    
    <div class="bg-purple-50 rounded-lg p-4 border border-purple-200">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-purple-800 text-sm font-medium">Total Nilai</p>
          <p class="text-xl font-bold text-purple-900 mt-1">{formatPrice(stats.totalValue)}</p>
        </div>
        <DollarSign class="text-purple-600" size={32} />
      </div>
    </div>
  </div>
  
  <!-- Products Table -->
  <div class="bg-white rounded-lg shadow overflow-hidden">
    <table class="w-full">
      <thead class="bg-gray-50 border-b border-gray-200">
        <tr>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produk</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kategori</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Harga</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stok</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        {#each products.slice(0, 10) as product}
          <tr class="hover:bg-gray-50">
            <td class="px-6 py-4">
              <div class="flex items-center">
                <img src={product.image} alt={product.name} class="w-10 h-10 rounded object-cover mr-3" />
                <span class="font-medium">{product.name}</span>
              </div>
            </td>
            <td class="px-6 py-4 text-gray-600">{product.category}</td>
            <td class="px-6 py-4 font-semibold">{formatPrice(product.price)}</td>
            <td class="px-6 py-4">
              <span class="font-medium {product.stock < 10 ? 'text-red-600' : 'text-gray-900'}">
                {product.stock}
              </span>
            </td>
            <td class="px-6 py-4">
              <span class="px-2 py-1 text-xs rounded-full {product.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}">
                {product.status}
              </span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
