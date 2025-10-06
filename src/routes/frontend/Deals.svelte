<script>
  import { link } from 'svelte-spa-router';
  import Navbar from '../../lib/components/frontend/Navbar.svelte';
  import Footer from '../../lib/components/frontend/Footer.svelte';
  import ProductCard from '../../lib/components/frontend/ProductCard.svelte';
  import { products } from '../../lib/stores/products';
  import { Tag, Clock, TrendingDown, Percent, Zap, Gift } from 'lucide-svelte';
  
  // Filter produk dengan diskon
  $: dealsProducts = $products.filter(p => p.discount && p.discount > 0);
  
  // Kategorikan deals
  $: flashDeals = dealsProducts.filter(p => p.discount >= 50).slice(0, 4);
  $: bigDeals = dealsProducts.filter(p => p.discount >= 30 && p.discount < 50).slice(0, 6);
  $: regularDeals = dealsProducts.filter(p => p.discount > 0 && p.discount < 30);
  
  function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  }
  
  // Countdown timer untuk flash sale (contoh: berakhir dalam 24 jam)
  let timeLeft = {
    hours: 23,
    minutes: 45,
    seconds: 30
  };
  
  setInterval(() => {
    if (timeLeft.seconds > 0) {
      timeLeft.seconds--;
    } else if (timeLeft.minutes > 0) {
      timeLeft.minutes--;
      timeLeft.seconds = 59;
    } else if (timeLeft.hours > 0) {
      timeLeft.hours--;
      timeLeft.minutes = 59;
      timeLeft.seconds = 59;
    }
  }, 1000);
</script>

<svelte:head>
  <title>Deals & Promo - ShopHub</title>
</svelte:head>

<Navbar />

<div class="min-h-screen bg-gray-50">
  <!-- Hero Banner -->
  <section class="bg-gradient-to-r from-red-600 to-pink-600 text-white py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <div class="flex items-center justify-center mb-4">
          <Tag class="w-12 h-12 mr-3" />
          <h1 class="text-5xl font-bold">Deals & Promo Spesial</h1>
        </div>
        <p class="text-xl text-red-100 mt-4 max-w-2xl mx-auto">
          Dapatkan diskon hingga 70% untuk produk pilihan. Buruan sebelum kehabisan!
        </p>
        
        <!-- Countdown Timer -->
        <div class="mt-8 bg-white/20 backdrop-blur-sm rounded-xl p-6 inline-block">
          <div class="flex items-center justify-center space-x-2 mb-3">
            <Clock class="w-5 h-5" />
            <p class="font-semibold">Flash Sale Berakhir Dalam:</p>
          </div>
          <div class="flex space-x-4 text-center">
            <div class="bg-white text-red-600 rounded-lg p-3 min-w-[70px]">
              <p class="text-3xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</p>
              <p class="text-xs mt-1">Jam</p>
            </div>
            <div class="bg-white text-red-600 rounded-lg p-3 min-w-[70px]">
              <p class="text-3xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</p>
              <p class="text-xs mt-1">Menit</p>
            </div>
            <div class="bg-white text-red-600 rounded-lg p-3 min-w-[70px]">
              <p class="text-3xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</p>
              <p class="text-xs mt-1">Detik</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Flash Deals (Diskon >= 50%) -->
  {#if flashDeals.length > 0}
    <section class="py-12 bg-gradient-to-b from-red-50 to-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-8">
          <div class="flex items-center">
            <div class="bg-red-600 text-white p-3 rounded-lg mr-4">
              <Zap class="w-6 h-6" />
            </div>
            <div>
              <h2 class="text-3xl font-bold text-gray-900">Flash Deals</h2>
              <p class="text-gray-600">Diskon hingga 70% - Stok Terbatas!</p>
            </div>
          </div>
          <span class="bg-red-100 text-red-700 px-4 py-2 rounded-full font-semibold text-sm">
            Hemat hingga 70%
          </span>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {#each flashDeals as product}
            <div class="relative">
              <!-- Flash Sale Badge -->
              <div class="absolute top-2 left-2 z-10 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
                <Zap class="w-4 h-4 mr-1" />
                -{product.discount}%
              </div>
              <ProductCard {product} />
            </div>
          {/each}
        </div>
      </div>
    </section>
  {/if}

  <!-- Big Deals (Diskon 30-50%) -->
  {#if bigDeals.length > 0}
    <section class="py-12 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-8">
          <div class="flex items-center">
            <div class="bg-orange-600 text-white p-3 rounded-lg mr-4">
              <TrendingDown class="w-6 h-6" />
            </div>
            <div>
              <h2 class="text-3xl font-bold text-gray-900">Big Deals</h2>
              <p class="text-gray-600">Diskon 30-50% untuk produk pilihan</p>
            </div>
          </div>
          <span class="bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-semibold text-sm">
            Hemat hingga 50%
          </span>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {#each bigDeals as product}
            <div class="relative">
              <!-- Deal Badge -->
              <div class="absolute top-2 left-2 z-10 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
                <Percent class="w-4 h-4 mr-1" />
                -{product.discount}%
              </div>
              <ProductCard {product} />
            </div>
          {/each}
        </div>
      </div>
    </section>
  {/if}

  <!-- Special Offers (Diskon < 30%) -->
  {#if regularDeals.length > 0}
    <section class="py-12 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-8">
          <div class="flex items-center">
            <div class="bg-blue-600 text-white p-3 rounded-lg mr-4">
              <Gift class="w-6 h-6" />
            </div>
            <div>
              <h2 class="text-3xl font-bold text-gray-900">Special Offers</h2>
              <p class="text-gray-600">Penawaran spesial untuk Anda</p>
            </div>
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {#each regularDeals.slice(0, 8) as product}
            <div class="relative">
              <!-- Discount Badge -->
              <div class="absolute top-2 left-2 z-10 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                -{product.discount}%
              </div>
              <ProductCard {product} />
            </div>
          {/each}
        </div>
        
        {#if regularDeals.length > 8}
          <div class="text-center mt-8">
            <a href="/shop" use:link class="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Lihat Semua Produk
            </a>
          </div>
        {/if}
      </div>
    </section>
  {/if}

  <!-- Empty State -->
  {#if dealsProducts.length === 0}
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Tag class="w-24 h-24 mx-auto text-gray-300 mb-6" />
        <h2 class="text-3xl font-bold text-gray-900 mb-4">Belum Ada Promo Tersedia</h2>
        <p class="text-gray-600 mb-8 max-w-md mx-auto">
          Saat ini belum ada promo atau diskon yang tersedia. Silakan cek kembali nanti atau lihat produk lainnya.
        </p>
        <a href="/shop" use:link class="inline-block bg-slate-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-600 transition-colors">
          Lihat Semua Produk
        </a>
      </div>
    </section>
  {/if}

  <!-- Promo Banner -->
  <section class="py-16 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <h2 class="text-4xl font-bold mb-4">Jangan Lewatkan Penawaran Terbaik!</h2>
        <p class="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
          Subscribe newsletter kami dan dapatkan info promo terbaru langsung ke email Anda
        </p>
        <form class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Masukkan email Anda" 
            class="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-300"
          />
          <button 
            type="submit" 
            class="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  </section>
</div>

<Footer />
