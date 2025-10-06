<script>
  import { link } from 'svelte-spa-router';
  import { ShoppingCart, Heart, Star } from 'lucide-svelte';
  import { cart } from '../../stores/cart';

  export let product;

  function addToCart() {
    cart.addItem(product);
  }

  function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  }
</script>

<div class="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full group border border-gray-100">
  <!-- Image Container - Fixed Height -->
  <a href={`/product/${product.id}`} use:link class="relative overflow-hidden block">
    <div class="aspect-square w-full bg-gray-100">
      <img 
        src={product.image} 
        alt={product.name}
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
    </div>
    {#if product.discount}
      <span class="absolute top-3 right-3 bg-red-500 text-white px-2.5 py-1 rounded-lg text-xs font-bold shadow-lg">
        -{product.discount}%
      </span>
    {/if}
    <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
  </a>

  <!-- Content Container - Flex Grow -->
  <div class="p-4 flex flex-col flex-grow">
    <!-- Category -->
    <p class="text-xs font-medium text-blue-600 uppercase tracking-wide mb-2">{product.category}</p>
    
    <!-- Title - Fixed Height -->
    <h3 class="font-semibold text-base text-gray-900 mb-2 line-clamp-2 h-12">
      <a href={`/product/${product.id}`} use:link class="hover:text-blue-600 transition-colors">
        {product.name}
      </a>
    </h3>
    
    <!-- Rating -->
    <div class="flex items-center mb-3">
      <div class="flex text-yellow-400 mr-2">
        {#each Array(5) as _, i}
          {#if i < Math.floor(product.rating)}
            <Star size={14} fill="currentColor" />
          {:else}
            <Star size={14} class="text-gray-300" />
          {/if}
        {/each}
      </div>
      <span class="text-xs text-gray-500 font-medium">({product.reviews || 0})</span>
    </div>
    
    <!-- Price -->
    <div class="mb-4">
      <div class="flex items-baseline gap-2">
        <span class="text-xl font-bold text-gray-900">
          {formatPrice(product.price)}
        </span>
        {#if product.originalPrice}
          <span class="text-sm text-gray-400 line-through">
            {formatPrice(product.originalPrice)}
          </span>
        {/if}
      </div>
    </div>

    <!-- Spacer to push buttons to bottom -->
    <div class="flex-grow"></div>

    <!-- Actions - Always at Bottom -->
    <div class="flex gap-2 mt-auto">
      <button 
        on:click={addToCart}
        class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-95"
      >
        <ShoppingCart size={18} />
        <span class="text-sm">Add to Cart</span>
      </button>
      <button class="bg-gray-100 hover:bg-red-50 text-gray-700 hover:text-red-500 p-2.5 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md active:scale-95">
        <Heart size={18} />
      </button>
    </div>
  </div>
</div>