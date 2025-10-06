<script>
  import { ShoppingCart, Heart, Star, Truck, Shield, RotateCcw } from 'lucide-svelte';
  import { cart } from '../../stores/cart';
  
  export let product;
  
  let quantity = 1;
  let selectedImage = product?.image || '';
  
  function addToCart() {
    cart.addItem(product, quantity);
    alert('Produk berhasil ditambahkan ke keranjang!');
  }
  
  function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  }
</script>

<div class="grid md:grid-cols-2 gap-8">
  <!-- Product Images -->
  <div class="space-y-4">
    <div class="aspect-square bg-gray-100 rounded-lg overflow-hidden">
      <img src={selectedImage} alt={product.name} class="w-full h-full object-cover" />
    </div>
    
    {#if product.images && product.images.length > 1}
      <div class="grid grid-cols-4 gap-2">
        {#each product.images as image}
          <button 
            on:click={() => selectedImage = image}
            class="aspect-square border-2 rounded-lg overflow-hidden {selectedImage === image ? 'border-blue-600' : 'border-gray-200'}"
          >
            <img src={image} alt={product.name} class="w-full h-full object-cover" />
          </button>
        {/each}
      </div>
    {/if}
  </div>
  
  <!-- Product Info -->
  <div class="space-y-6">
    <div>
      <p class="text-sm text-gray-500 mb-1">{product.category}</p>
      <h1 class="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
      
      <div class="flex items-center gap-2 mb-4">
        <div class="flex items-center">
          {#each Array(5) as _, i}
            <Star size={16} class="fill-yellow-400 text-yellow-400" />
          {/each}
        </div>
        <span class="text-sm text-gray-600">({product.reviews || 0} ulasan)</span>
      </div>
      
      <div class="flex items-baseline gap-3">
        <span class="text-3xl font-bold text-blue-600">{formatPrice(product.price)}</span>
        {#if product.originalPrice}
          <span class="text-lg text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
          <span class="bg-red-500 text-white px-2 py-1 rounded text-sm">-{product.discount}%</span>
        {/if}
      </div>
    </div>
    
    <div class="border-t border-b border-gray-200 py-4">
      <p class="text-gray-700 leading-relaxed">{product.description}</p>
    </div>
    
    <div class="space-y-4">
      <div class="flex items-center gap-4">
        <label class="font-semibold">Jumlah:</label>
        <div class="flex items-center border border-gray-300 rounded-lg">
          <button 
            on:click={() => quantity = Math.max(1, quantity - 1)}
            class="px-4 py-2 hover:bg-gray-100"
          >
            -
          </button>
          <input 
            type="number" 
            bind:value={quantity} 
            min="1"
            class="w-16 text-center border-x border-gray-300 py-2"
          />
          <button 
            on:click={() => quantity++}
            class="px-4 py-2 hover:bg-gray-100"
          >
            +
          </button>
        </div>
        <span class="text-sm text-gray-500">Stok: {product.stock || 0}</span>
      </div>
      
      <div class="flex gap-3">
        <button on:click={addToCart} class="btn-primary flex-1 flex items-center justify-center gap-2">
          <ShoppingCart size={20} />
          Tambah ke Keranjang
        </button>
        <button class="btn-secondary px-4">
          <Heart size={20} />
        </button>
      </div>
    </div>
    
    <div class="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200">
      <div class="text-center">
        <Truck class="mx-auto mb-2 text-blue-600" size={24} />
        <p class="text-sm font-semibold">Gratis Ongkir</p>
        <p class="text-xs text-gray-500">Min. belanja 100rb</p>
      </div>
      <div class="text-center">
        <Shield class="mx-auto mb-2 text-blue-600" size={24} />
        <p class="text-sm font-semibold">Garansi 100%</p>
        <p class="text-xs text-gray-500">Produk original</p>
      </div>
      <div class="text-center">
        <RotateCcw class="mx-auto mb-2 text-blue-600" size={24} />
        <p class="text-sm font-semibold">30 Hari Retur</p>
        <p class="text-xs text-gray-500">Pengembalian mudah</p>
      </div>
    </div>
  </div>
</div>
