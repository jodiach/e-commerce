<script>
  import { onMount } from 'svelte';
  import { link } from 'svelte-spa-router';
  import Navbar from '../../lib/components/frontend/Navbar.svelte';
  import Footer from '../../lib/components/frontend/Footer.svelte';
  import ProductDetail from '../../lib/components/frontend/ProductDetail.svelte';
  import { products } from '../../lib/stores/products';
  
  export let params = {};
  
  let product = null;
  let loading = true;
  
  onMount(() => {
    // Get product by ID from store
    const productId = parseInt(params.id);
    
    const unsubscribe = products.subscribe(allProducts => {
      product = allProducts.find(p => p.id === productId);
      
      // Add mock images array if not exists
      if (product && !product.images) {
        product = {
          ...product,
          images: [product.image, product.image, product.image]
        };
      }
      
      loading = false;
    });
    
    return unsubscribe;
  });
</script>

<Navbar />

<div class="min-h-screen bg-gray-50 py-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Breadcrumb -->
    <nav class="mb-6 text-sm">
      <a href="/" use:link class="text-gray-500 hover:text-blue-600">Home</a>
      <span class="mx-2 text-gray-400">/</span>
      <a href="/shop" use:link class="text-gray-500 hover:text-blue-600">Shop</a>
      <span class="mx-2 text-gray-400">/</span>
      <span class="text-gray-900">{product?.name || 'Product'}</span>
    </nav>
    
    {#if loading}
      <div class="text-center py-12">
        <p class="text-gray-500">Loading...</p>
      </div>
    {:else if product}
      <div class="card">
        <ProductDetail {product} />
      </div>
    {:else}
      <div class="text-center py-12">
        <p class="text-gray-500">Produk tidak ditemukan</p>
        <a href="/shop" use:link class="btn-primary inline-block mt-4">
          Kembali ke Shop
        </a>
      </div>
    {/if}
  </div>
</div>

<Footer />
