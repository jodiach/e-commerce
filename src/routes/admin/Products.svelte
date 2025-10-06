<script>
  import AdminLayout from '../../lib/layouts/AdminLayout.svelte';
  import { Plus, Edit, Trash2, Search, Star, Package, TrendingUp, Filter, Grid, List, X, ChevronRight, Eye, ShoppingCart } from 'lucide-svelte';
  import { products } from '../../lib/stores/products';
  import { formatCurrency } from '../../lib/utils/formatters';

  let searchQuery = '';
  let showModal = false;
  let viewMode = 'grid'; // 'grid' or 'list'
  let editingProduct = null;
  let formData = {
    name: '',
    category: '',
    price: 0,
    stock: 0,
    description: '',
    image: '',
    featured: false,
    rating: 0,
    reviews: 0
  };

  function openModal(product = null) {
    editingProduct = product;
    if (product) {
      formData = { ...product };
    } else {
      formData = {
        name: '',
        category: '',
        price: 0,
        stock: 0,
        description: '',
        image: '',
        featured: false,
        rating: 0,
        reviews: 0
      };
    }
    showModal = true;
  }

  function closeModal() {
    showModal = false;
    editingProduct = null;
  }

  function handleSubmit() {
    if (editingProduct) {
      products.updateProduct(editingProduct.id, formData);
    } else {
      products.addProduct(formData);
    }
    closeModal();
  }

  function handleDelete(id) {
    if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      products.deleteProduct(id);
    }
  }

  $: filteredProducts = $products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Calculate statistics
  $: totalProducts = $products.length;
  $: featuredProducts = $products.filter(p => p.featured).length;
  $: lowStockProducts = $products.filter(p => p.stock < 10).length;
  $: outOfStockProducts = $products.filter(p => p.stock === 0).length;
</script>

<AdminLayout>
<div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
  <!-- Header with Stats -->
  <div class="mb-8">
    <div class="flex justify-between items-center mb-6">
      <div>
        <h1 class="text-4xl font-bold text-gray-800 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Manajemen Produk</h1>
        <p class="text-gray-600 mt-2">Kelola semua produk di toko Anda dengan mudah</p>
      </div>
      <button on:click={() => openModal()} class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 flex items-center space-x-2">
        <Plus size={20} />
        <span>Tambah Produk</span>
      </button>
    </div>
    
    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-500 text-sm">Total Produk</p>
            <p class="text-2xl font-bold text-gray-800">{totalProducts}</p>
          </div>
          <div class="bg-blue-100 p-3 rounded-full">
            <Package class="text-blue-600" size={24} />
          </div>
        </div>
      </div>
      
      <div class="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-500 text-sm">Produk Unggulan</p>
            <p class="text-2xl font-bold text-gray-800">{featuredProducts}</p>
          </div>
          <div class="bg-green-100 p-3 rounded-full">
            <Star class="text-green-600" size={24} />
          </div>
        </div>
      </div>
      
      <div class="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-500 text-sm">Stok Rendah</p>
            <p class="text-2xl font-bold text-gray-800">{lowStockProducts}</p>
          </div>
          <div class="bg-yellow-100 p-3 rounded-full">
            <TrendingUp class="text-yellow-600" size={24} />
          </div>
        </div>
      </div>
      
      <div class="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-500 text-sm">Habis Stok</p>
            <p class="text-2xl font-bold text-gray-800">{outOfStockProducts}</p>
          </div>
          <div class="bg-red-100 p-3 rounded-full">
            <X class="text-red-600" size={24} />
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Search & Filter -->
  <div class="bg-white rounded-xl shadow-md p-6 mb-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div class="relative flex-1 max-w-md">
        <input
          type="text"
          bind:value={searchQuery}
          placeholder="Cari produk..."
          class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
      </div>
      
      <div class="flex items-center space-x-2">
        <button 
          class="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
          class:bg-blue-100={viewMode === 'grid'}
          on:click={() => viewMode = 'grid'}
        >
          <Grid size={20} class={viewMode === 'grid' ? 'text-blue-600' : ''} />
        </button>
        <button 
          class="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
          class:bg-blue-100={viewMode === 'list'}
          on:click={() => viewMode = 'list'}
        >
          <List size={20} class={viewMode === 'list' ? 'text-blue-600' : ''} />
        </button>
        <button class="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
          <Filter size={20} />
        </button>
      </div>
    </div>
  </div>

  <!-- Products Display -->
  {#if viewMode === 'grid'}
    <!-- Grid View -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {#each filteredProducts as product}
        <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
          <div class="relative">
            <img src={product.image} alt={product.name} class="w-full h-48 object-cover" />
            {#if product.featured}
              <div class="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center">
                <Star size={12} class="mr-1" />
                Unggulan
              </div>
            {/if}
            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <h3 class="text-white font-bold text-lg">{product.name}</h3>
            </div>
          </div>
          
          <div class="p-4">
            <div class="flex justify-between items-center mb-2">
              <span class="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">{product.category}</span>
              <div class="flex items-center">
                <Star size={14} class="text-yellow-400 fill-current" />
                <span class="text-sm ml-1 text-gray-600">{product.rating} ({product.reviews})</span>
              </div>
            </div>
            
            <p class="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
            
            <div class="flex justify-between items-center mb-3">
              <span class="text-xl font-bold text-gray-800">{formatCurrency(product.price)}</span>
              <span class="text-sm {product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-yellow-600' : 'text-red-600'}">
                {product.stock > 0 ? `${product.stock} unit` : 'Habis'}
              </span>
            </div>
            
            <div class="flex space-x-2">
              <button 
                on:click={() => openModal(product)}
                class="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center"
              >
                <Edit size={16} class="mr-1" />
                Edit
              </button>
              <button 
                on:click={() => handleDelete(product.id)}
                class="flex-1 bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center"
              >
                <Trash2 size={16} class="mr-1" />
                Hapus
              </button>
            </div>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <!-- List View -->
    <div class="bg-white rounded-xl shadow-md overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
            <tr>
              <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produk</th>
              <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kategori</th>
              <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Harga</th>
              <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stok</th>
              <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
              <th class="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            {#each filteredProducts as product, index}
              <tr class="hover:bg-gray-50 transition-colors" style="animation: fadeIn 0.3s ease-in-out {index * 0.05}s both">
                <td class="px-6 py-4">
                  <div class="flex items-center space-x-3">
                    <div class="relative">
                      <img src={product.image} alt={product.name} class="w-12 h-12 rounded-lg object-cover" />
                      {#if product.featured}
                        <div class="absolute -top-1 -right-1 bg-yellow-400 rounded-full p-1">
                          <Star size={10} class="text-yellow-900 fill-current" />
                        </div>
                      {/if}
                    </div>
                    <div>
                      <span class="font-medium text-gray-900">{product.name}</span>
                      <p class="text-xs text-gray-500 truncate max-w-xs">{product.description}</p>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span class="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">{product.category}</span>
                </td>
                <td class="px-6 py-4 font-semibold text-gray-900">{formatCurrency(product.price)}</td>
                <td class="px-6 py-4">
                  <span class="px-2 py-1 text-sm rounded-full {product.stock > 20 ? 'bg-green-100 text-green-800' : product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}">
                    {product.stock} unit
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <Star size={14} class="text-yellow-400 fill-current" />
                    <span class="ml-1 text-sm text-gray-600">{product.rating}</span>
                    <span class="ml-1 text-xs text-gray-500">({product.reviews})</span>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span class="px-2 py-1 text-sm rounded-full {product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    {product.stock > 0 ? 'Tersedia' : 'Habis'}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex justify-end space-x-2">
                    <button 
                      on:click={() => openModal(product)}
                      class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      on:click={() => handleDelete(product.id)}
                      class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  {/if}

  <!-- Modal -->
  {#if showModal}
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all" style="animation: slideUp 0.3s ease-out">
        <div class="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div class="flex justify-between items-center">
            <h2 class="text-2xl font-bold text-gray-800">{editingProduct ? 'Edit Produk' : 'Tambah Produk'}</h2>
            <button on:click={closeModal} class="p-2 rounded-lg hover:bg-white transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>

        <form on:submit|preventDefault={handleSubmit} class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Nama Produk</label>
            <input
              type="text"
              bind:value={formData.name}
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
              <select bind:value={formData.category} required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="">Pilih Kategori</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Sports">Sports</option>
                <option value="Home & Living">Home & Living</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Harga</label>
              <input
                type="number"
                bind:value={formData.price}
                required
                min="0"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Stok</label>
            <input
              type="number"
              bind:value={formData.stock}
              required
              min="0"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">URL Gambar</label>
            <input
              type="url"
              bind:value={formData.image}
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Deskripsi</label>
            <textarea
              bind:value={formData.description}
              rows="4"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            ></textarea>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Rating</label>
              <input
                type="number"
                bind:value={formData.rating}
                min="0"
                max="5"
                step="0.1"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Jumlah Review</label>
              <input
                type="number"
                bind:value={formData.reviews}
                min="0"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div class="flex items-center p-4 bg-blue-50 rounded-lg">
            <input
              type="checkbox"
              id="featured"
              bind:checked={formData.featured}
              class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
            />
            <label for="featured" class="ml-2 text-sm font-medium text-gray-700">
              Tampilkan sebagai Produk Unggulan
            </label>
          </div>

          <div class="flex justify-end space-x-3 pt-4">
            <button type="button" on:click={closeModal} class="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">
              Batal
            </button>
            <button type="submit" class="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all">
              {editingProduct ? 'Update' : 'Simpan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  {/if}
</div>

<style>
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>
</AdminLayout>