<script>
  import { cart, cartTotal } from '../../lib/stores/cart';
  import { link } from 'svelte-spa-router';
  import { Trash2, Plus, Minus } from 'lucide-svelte';

  function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR'
    }).format(price);
  }

  function updateQuantity(productId, delta) {
    const item = $cart.find(i => i.id === productId);
    if (item) {
      const newQuantity = item.quantity + delta;
      if (newQuantity > 0) {
        cart.updateQuantity(productId, newQuantity);
      }
    }
  }
</script>

<div class="min-h-screen bg-gray-50 py-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold mb-8">Keranjang Belanja</h1>

    {#if $cart.length === 0}
      <div class="card text-center py-16">
        <p class="text-gray-500 text-lg mb-4">Keranjang belanja Anda kosong</p>
        <a href="/shop" use:link class="btn-primary inline-block">
          Mulai Belanja
        </a>
      </div>
    {:else}
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Cart Items -->
        <div class="lg:col-span-2 space-y-4">
          {#each $cart as item}
            <div class="card flex flex-col sm:flex-row gap-4">
              <img 
                src={item.image} 
                alt={item.name}
                class="w-full sm:w-32 h-32 object-cover rounded-lg"
              />
              
              <div class="flex-1">
                <h3 class="font-semibold text-lg mb-2">{item.name}</h3>
                <p class="text-gray-600 mb-2">{item.category}</p>
                <p class="text-blue-600 font-bold">{formatPrice(item.price)}</p>
              </div>

              <div class="flex sm:flex-col justify-between sm:justify-start items-center sm:items-end gap-4">
                <!-- Quantity Controls -->
                <div class="flex items-center space-x-2 border border-gray-300 rounded-lg">
                  <button 
                    on:click={() => updateQuantity(item.id, -1)}
                    class="p-2 hover:bg-gray-100 rounded-l-lg"
                  >
                    <Minus size={16} />
                  </button>
                  <span class="px-4 font-semibold">{item.quantity}</span>
                  <button 
                    on:click={() => updateQuantity(item.id, 1)}
                    class="p-2 hover:bg-gray-100 rounded-r-lg"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <!-- Remove Button -->
                <button 
                  on:click={() => cart.removeItem(item.id)}
                  class="text-red-500 hover:text-red-700 p-2"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          {/each}
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="card sticky top-24">
            <h2 class="text-xl font-bold mb-4">Ringkasan Pesanan</h2>
            
            <div class="space-y-3 mb-6">
              <div class="flex justify-between">
                <span class="text-gray-600">Subtotal</span>
                <span class="font-semibold">{formatPrice($cartTotal)}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Ongkir</span>
                <span class="font-semibold">{formatPrice(0)}</span>
              </div>
              <div class="border-t pt-3 flex justify-between text-lg">
                <span class="font-bold">Total</span>
                <span class="font-bold text-blue-600">{formatPrice($cartTotal)}</span>
              </div>
            </div>

            <a href="/checkout" use:link class="btn-primary w-full text-center block">
              Lanjut ke Pembayaran
            </a>

            <a href="/shop" use:link class="btn-secondary w-full text-center block mt-3">
              Lanjut Belanja
            </a>
          </div>
        </div>
      </div>
    {/if}
  </div>
</div>