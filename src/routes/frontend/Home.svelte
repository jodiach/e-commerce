<script>
  import { link } from 'svelte-spa-router';
  import ProductCard from '../../lib/components/frontend/ProductCard.svelte';
  import { ChevronRight, Star, Truck, ArrowRight, Heart, ShoppingBag } from 'lucide-svelte';
  import { featuredProducts, products } from '../../lib/stores/products';

  let activeCategory = 0;
  let email = '';
  let subscribed = false;

  function handleSubscribe(e) {
    e.preventDefault();
    if (email) {
      subscribed = true;
      setTimeout(() => {
        subscribed = false;
        email = '';
      }, 3000);
    }
  }

  const categories = [
    { name: 'Electronics', color: 'bg-slate-100 hover:bg-slate-200' },
    { name: 'Fashion', color: 'bg-slate-100 hover:bg-slate-200' },
    { name: 'Sports', color: 'bg-slate-100 hover:bg-slate-200' },
    { name: 'Home & Living', color: 'bg-slate-100 hover:bg-slate-200' }
  ];

  // Get new arrivals (latest products)
  $: newArrivals = $products
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);
</script>

<svelte:head>
  <title>ShopHub - Belanja Produk Terbaik dengan Harga Terjangkau</title>
</svelte:head>

<div class="min-h-screen bg-gray-50">
  <!-- Hero Section -->
  <section class="relative bg-slate-800 text-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="space-y-8">
          <h1 class="text-5xl md:text-6xl font-bold leading-tight">
            Belanja Produk <span class="text-slate-300">Terbaik</span> dengan Harga Terjangkau
          </h1>
          <p class="text-xl text-slate-300 max-w-lg">
            Dapatkan diskon hingga 50% untuk produk pilihan hari ini. Kualitas terjamin dengan pengiriman cepat ke seluruh Indonesia.
          </p>
          <div class="flex flex-col sm:flex-row gap-4">
            <a href="/shop" use:link class="bg-slate-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center">
              <ShoppingBag class="w-5 h-5 mr-2" />
              Mulai Belanja
            </a>
            <a href="/deals" use:link class="border-2 border-slate-500 px-8 py-4 rounded-lg font-semibold hover:bg-slate-700 transition-all transform hover:scale-105 flex items-center justify-center">
              Lihat Promo
              <ArrowRight class="w-5 h-5 ml-2" />
            </a>
          </div>
          
          <div class="flex items-center space-x-8 pt-4">
            <div>
              <p class="text-3xl font-bold">10K+</p>
              <p class="text-slate-400">Produk</p>
            </div>
            <div>
              <p class="text-3xl font-bold">5K+</p>
              <p class="text-slate-400">Pelanggan</p>
            </div>
            <div>
              <p class="text-3xl font-bold">4.8</p>
              <p class="text-slate-400">Rating</p>
            </div>
          </div>
        </div>
        <div class="hidden md:block relative">
          <div class="relative z-10">
            <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600" alt="Shopping" class="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500" />
            <div class="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 flex items-center space-x-3">
              <div class="bg-slate-100 p-2 rounded-lg">
                <Truck class="text-slate-700" size={24} />
              </div>
              <div>
                <p class="font-semibold">Gratis Ongkir</p>
                <p class="text-sm text-gray-600">Min. pembelian Rp 100.000</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Features -->
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">Mengapa Memilih Kami?</h2>
        <p class="text-gray-600 max-w-2xl mx-auto">Kami berkomitmen untuk memberikan pengalaman berbelanja terbaik</p>
      </div>
      
      <div class="grid md:grid-cols-3 gap-8">
        <div class="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-all transform hover:-translate-y-1">
          <div class="bg-slate-200 p-4 rounded-xl inline-flex mb-6">
            <Truck class="text-slate-700" size={28} />
          </div>
          <h3 class="font-bold text-xl mb-3 text-gray-900">Gratis Ongkir</h3>
          <p class="text-gray-600">Untuk pembelian minimal Rp 100.000 di seluruh Indonesia</p>
        </div>
        
        <div class="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-all transform hover:-translate-y-1">
          <div class="bg-slate-200 p-4 rounded-xl inline-flex mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 class="font-bold text-xl mb-3 text-gray-900">Kualitas Terjamin</h3>
          <p class="text-gray-600">100% produk original dan bergaransi resmi</p>
        </div>
        
        <div class="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-all transform hover:-translate-y-1">
          <div class="bg-slate-200 p-4 rounded-xl inline-flex mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 class="font-bold text-xl mb-3 text-gray-900">Harga Terbaik</h3>
          <p class="text-gray-600">Jaminan harga termurah se-Indonesia</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Featured Products -->
  <section class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Produk Unggulan</h2>
          <p class="text-gray-600">Produk pilihan dengan rating tertinggi</p>
        </div>
        <a href="/shop" use:link class="flex items-center text-slate-700 hover:text-slate-900 font-semibold mt-4 md:mt-0 group">
          Lihat Semua
          <ChevronRight class="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {#each $featuredProducts as product, index}
          <div class="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1 overflow-hidden group" style="animation-delay: {index * 100}ms">
            <div class="relative">
              <img src={product.image} alt={product.name} class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
              {#if product.featured}
                <span class="absolute top-4 left-4 bg-slate-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Featured
                </span>
              {/if}
              {#if product.stock < 10}
                <span class="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Low Stock
                </span>
              {/if}
              <button class="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <Heart class="w-5 h-5 text-gray-600 hover:text-red-500" />
              </button>
            </div>
            <div class="p-6">
              <p class="text-sm text-slate-600 font-medium mb-1">{product.category}</p>
              <h3 class="font-semibold text-lg text-gray-900 mb-2">{product.name}</h3>
              <div class="flex items-center mb-3">
                <div class="flex text-amber-400">
                  {#each Array(Math.floor(product.rating || 0)) as _}
                    <Star class="w-4 h-4 fill-current" />
                  {/each}
                </div>
                <span class="text-sm text-gray-500 ml-2">({product.reviews || 0})</span>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</p>
                </div>
                <a href={`/product/${product.id}`} use:link class="bg-slate-700 text-white p-2 rounded-lg hover:bg-slate-600 transition-colors">
                  <ShoppingBag class="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Categories -->
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">Kategori Populer</h2>
        <p class="text-gray-600 max-w-2xl mx-auto">Jelajahi berbagai kategori produk pilihan</p>
      </div>
      
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        {#each categories as category, index}
          <a 
            href={`/shop?category=${category.name}`} 
            use:link 
            class={`group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-all transform hover:-translate-y-1 ${category.color}`}
            on:mouseenter={() => activeCategory = index}
          >
            <div class="h-40 flex flex-col items-center justify-center p-6 text-gray-800">
              <h3 class="font-bold text-lg">{category.name}</h3>
            </div>
            <div class="absolute bottom-0 left-0 right-0 bg-white p-4 transform translate-y-full group-hover:translate-y-0 transition-transform">
              <p class="text-sm text-gray-600">Lihat semua produk</p>
            </div>
          </a>
        {/each}
      </div>
    </div>
  </section>

  <!-- Newsletter -->
  <section class="py-16 bg-slate-800 text-white">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl md:text-4xl font-bold mb-4">Dapatkan Penawaran Terbaik</h2>
      <p class="text-slate-300 mb-8 text-lg">Subscribe newsletter kami dan dapatkan diskon 10% untuk pembelian pertama</p>
      
      {#if subscribed}
        <div class="bg-green-600 text-white px-6 py-3 rounded-lg font-medium inline-flex items-center">
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
          Terima kasih! Anda telah berhasil berlangganan.
        </div>
      {:else}
        <form class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" on:submit={handleSubscribe}>
          <input
            type="email"
            placeholder="Email Anda"
            bind:value={email}
            required
            class="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-slate-500"
          />
          <button type="submit" class="bg-slate-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-600 transition-all transform hover:scale-105 flex items-center justify-center">
            Subscribe
            <ArrowRight class="w-5 h-5 ml-2" />
          </button>
        </form>
      {/if}
    </div>
  </section>
  
  <!-- Floating Admin Button -->
  <a 
    href="/admin" 
    use:link
    class="fixed bottom-6 right-6 bg-slate-800 text-white p-4 rounded-full shadow-lg hover:bg-slate-700 transition-all hover:scale-110 z-40 group"
    title="Admin Panel"
  >
    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
    <span class="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-800 text-white px-3 py-1 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
      Admin Panel
    </span>
  </a>
</div>

<style>
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .grid > div {
    animation: fadeIn 0.5s ease-out forwards;
    opacity: 0;
  }
</style>