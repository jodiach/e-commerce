<script>
  import { onMount } from 'svelte';
  import Navbar from '../../lib/components/frontend/Navbar.svelte';
  import Footer from '../../lib/components/frontend/Footer.svelte';
  import ProductCard from '../../lib/components/frontend/ProductCard.svelte';
  import { Search, X, RefreshCw, Grid, List, SlidersHorizontal } from 'lucide-svelte';
  import { products, categories as storeCategories } from '../../lib/stores/products';

  let filteredProducts = [];
  let displayedProducts = [];
  let filters = { category: [], priceRange: 'all', sortBy: 'popular', search: '' };
  let showFilters = false;
  let isLoading = true;
  let viewMode = 'grid';
  let currentPage = 1;
  let productsPerPage = 9;
  let priceRange = [0, 5000];
  let totalPages = 0;

  const sortOptions = [
    { value: 'popular', label: 'Populer' },
    { value: 'newest', label: 'Terbaru' },
    { value: 'price-low', label: 'Harga Terendah' },
    { value: 'price-high', label: 'Harga Tertinggi' },
    { value: 'rating', label: 'Rating Tertinggi' }
  ];

  onMount(() => {
    const savedFilters = localStorage.getItem('productFilters');
    if (savedFilters) filters = JSON.parse(savedFilters);
    setTimeout(() => isLoading = false, 500);
  });

  $: categoriesWithCounts = $storeCategories
    .filter(cat => cat !== 'All')
    .map(cat => ({ value: cat, label: cat, count: $products.filter(p => p.category === cat).length }));

  function applyFilters() {
    filteredProducts = $products.filter(product => {
      if (filters.search && !product.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
      if (filters.category.length > 0 && !filters.category.includes(product.category)) return false;
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
      return true;
    });

    if (filters.sortBy === 'newest') filteredProducts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    else if (filters.sortBy === 'price-low') filteredProducts.sort((a, b) => a.price - b.price);
    else if (filters.sortBy === 'price-high') filteredProducts.sort((a, b) => b.price - a.price);
    else if (filters.sortBy === 'rating') filteredProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    else if (filters.sortBy === 'popular') filteredProducts.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));

    updatePagination();
  }

  function updatePagination() {
    const startIndex = (currentPage - 1) * productsPerPage;
    displayedProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);
  }

  function resetFilters() {
    filters = { category: [], priceRange: 'all', sortBy: 'popular', search: '' };
    priceRange = [0, 5000];
    currentPage = 1;
  }

  $: if ($products && $products.length > 0) applyFilters();
  $: if (filters) { localStorage.setItem('productFilters', JSON.stringify(filters)); applyFilters(); }
  $: totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  $: if (currentPage) updatePagination();
</script>

<Navbar />

<div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
  <div class="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-4xl font-bold text-gray-900 mb-2">Katalog Produk</h1>
      <p class="text-gray-600 text-lg">Temukan produk terbaik untuk Anda • <span class="font-semibold text-blue-600">{filteredProducts.length}</span> produk tersedia</p>
    </div>

    <!-- Search Bar -->
    <div class="mb-6">
      <div class="relative max-w-3xl">
        <Search class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input type="text" bind:value={filters.search} placeholder="Cari produk berdasarkan nama..." 
          class="w-full pl-12 pr-12 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm text-base" />
        {#if filters.search}
          <button on:click={() => filters.search = ''} class="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
            <X class="w-5 h-5" />
          </button>
        {/if}
      </div>
    </div>

    <div class="flex flex-col lg:flex-row gap-6">
      <!-- Sidebar Filters -->
      <aside class="hidden lg:block w-72 shrink-0">
        <div class="bg-white rounded-xl shadow-sm p-6 sticky top-6">
          <div class="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
            <h3 class="font-bold text-xl text-gray-900 flex items-center gap-2">
              <SlidersHorizontal size={20} class="text-blue-600" />
              Filter
            </h3>
            <button on:click={resetFilters} class="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 transition-colors">
              <RefreshCw class="w-4 h-4" />Reset
            </button>
          </div>

          <!-- Category Filter -->
          <div class="mb-6">
            <h4 class="font-semibold mb-3 text-gray-900 text-base">Kategori</h4>
            <div class="space-y-1 max-h-64 overflow-y-auto">
              {#each categoriesWithCounts as category}
                <label class="flex items-center justify-between cursor-pointer hover:bg-blue-50 p-2.5 rounded-lg transition-colors group">
                  <div class="flex items-center gap-2">
                    <input type="checkbox" bind:group={filters.category} value={category.value} 
                      class="w-4 h-4 text-blue-600 focus:ring-blue-500 rounded border-gray-300" />
                    <span class="text-gray-700 text-sm font-medium group-hover:text-blue-700">{category.label}</span>
                  </div>
                  <span class="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full font-medium">{category.count}</span>
                </label>
              {/each}
            </div>
          </div>

          <!-- Price Range -->
          <div class="pt-4 border-t border-gray-200">
            <h4 class="font-semibold mb-4 text-gray-900 text-base">Rentang Harga</h4>
            <div class="space-y-4">
              <div>
                <div class="flex justify-between mb-2">
                  <span class="text-xs text-gray-600 font-medium">Minimum</span>
                  <span class="text-sm text-blue-600 font-bold">Rp {priceRange[0].toLocaleString('id-ID')}</span>
                </div>
                <input type="range" min="0" max="5000" step="100" bind:value={priceRange[0]} 
                  class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              </div>
              <div>
                <div class="flex justify-between mb-2">
                  <span class="text-xs text-gray-600 font-medium">Maximum</span>
                  <span class="text-sm text-blue-600 font-bold">Rp {priceRange[1].toLocaleString('id-ID')}</span>
                </div>
                <input type="range" min="0" max="5000" step="100" bind:value={priceRange[1]} 
                  class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              </div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main Content -->
      <div class="flex-1 min-w-0">
        <!-- Toolbar -->
        <div class="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div class="flex items-center gap-3">
              <button on:click={() => showFilters = !showFilters} 
                class="lg:hidden bg-blue-600 text-white rounded-lg px-4 py-2.5 flex items-center gap-2 font-medium shadow-sm hover:bg-blue-700 transition-colors">
                <SlidersHorizontal size={18} /><span>Filter</span>
              </button>
              <div class="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
                <button on:click={() => viewMode = 'grid'} 
                  class="p-2 rounded-md transition-all {viewMode === 'grid' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}">
                  <Grid class="w-5 h-5" />
                </button>
                <button on:click={() => viewMode = 'list'} 
                  class="p-2 rounded-md transition-all {viewMode === 'list' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}">
                  <List class="w-5 h-5" />
                </button>
              </div>
            </div>
            <div class="flex items-center gap-3 w-full sm:w-auto">
              <select bind:value={productsPerPage} 
                class="border-2 border-gray-200 rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value={9}>9 per halaman</option>
                <option value={18}>18 per halaman</option>
                <option value={36}>36 per halaman</option>
              </select>
              <select bind:value={filters.sortBy} 
                class="border-2 border-gray-200 rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent flex-1 sm:flex-initial">
                {#each sortOptions as option}
                  <option value={option.value}>{option.label}</option>
                {/each}
              </select>
            </div>
          </div>
        </div>

        <!-- Products Grid -->
        {#if isLoading}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {#each Array(12) as _}
              <div class="bg-white rounded-xl shadow-sm overflow-hidden animate-pulse">
                <div class="aspect-square bg-gray-200"></div>
                <div class="p-4 space-y-3">
                  <div class="h-3 bg-gray-200 rounded w-1/3"></div>
                  <div class="h-4 bg-gray-200 rounded"></div>
                  <div class="h-4 bg-gray-200 rounded w-2/3"></div>
                  <div class="h-10 bg-gray-200 rounded mt-4"></div>
                </div>
              </div>
            {/each}
          </div>
        {:else if displayedProducts.length > 0}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {#each displayedProducts as product}
              <ProductCard {product} />
            {/each}
          </div>

          <!-- Pagination -->
          {#if totalPages > 1}
            <div class="flex justify-center items-center gap-2 mt-8">
              <button on:click={() => currentPage = Math.max(1, currentPage - 1)} disabled={currentPage === 1}
                class="px-4 py-2 border-2 border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 font-medium text-sm transition-colors">
                ← Previous
              </button>
              <div class="flex gap-2">
                {#each Array(Math.min(totalPages, 5)) as _, i}
                  <button on:click={() => currentPage = i + 1}
                    class="w-10 h-10 rounded-lg font-medium text-sm transition-all {currentPage === i + 1 ? 'bg-blue-600 text-white shadow-md' : 'border-2 border-gray-300 hover:border-blue-600 hover:text-blue-600'}">
                    {i + 1}
                  </button>
                {/each}
              </div>
              <button on:click={() => currentPage = Math.min(totalPages, currentPage + 1)} disabled={currentPage === totalPages}
                class="px-4 py-2 border-2 border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 font-medium text-sm transition-colors">
                Next →
              </button>
            </div>
          {/if}
        {:else}
          <div class="text-center py-20 bg-white rounded-xl shadow-sm">
            <div class="mb-4">
              <Search class="w-16 h-16 text-gray-300 mx-auto" />
            </div>
            <p class="text-gray-900 text-xl font-semibold mb-2">Tidak ada produk ditemukan</p>
            <p class="text-gray-500 mb-6">Coba ubah filter atau kata kunci pencarian Anda</p>
            <button on:click={resetFilters} 
              class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold shadow-sm transition-colors">
              Reset Semua Filter
            </button>
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>

<Footer />
