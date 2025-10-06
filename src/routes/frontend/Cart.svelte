<script>
  import { link } from 'svelte-spa-router';
  import Navbar from '../../lib/components/frontend/Navbar.svelte';
  import Footer from '../../lib/components/frontend/Footer.svelte';
  import { cart, cartTotal } from '../../lib/stores/cart';
  import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-svelte';
  
  function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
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
  
  function removeItem(productId) {
    if (confirm('Hapus produk dari keranjang?')) {
      cart.removeItem(productId);
    }
  }
</script>

<Navbar />

<div class="min-h-screen bg-gray-50 py-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold mb-8">Keranjang Belanja</h1>

    {#if $cart.length === 0}
      <div class="card text-center py-16">
        <ShoppingBag class="mx-auto mb-4 text-gray-400" size={64} />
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
            <div class="card">
              <div class="flex flex-col sm:flex-row gap-4">
                <img 
                  src={item.image} 
                  alt={item.name}
                  class="w-full sm:w-32 h-32 object-cover rounded-lg"
                />
                
                <div class="flex-1">
                  <div class="flex justify-between items-start mb-2">
                    <div>
                      <h3 class="font-semibold text-lg mb-1">{item.name}</h3>
                      <p class="text-sm text-gray-500">{item.category}</p>
                    </div>
                    <button 
                      on:click={() => removeItem(item.id)}
                      class="text-red-600 hover:bg-red-50 p-2 rounded-lg"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                  
                  <p class="text-blue-600 font-bold text-lg mb-3">{formatPrice(item.price)}</p>
                  
                  <div class="flex items-center gap-4">
                    <div class="flex items-center border border-gray-300 rounded-lg">
                      <button 
                        on:click={() => updateQuantity(item.id, -1)}
                        class="p-2 hover:bg-gray-100 rounded-l-lg"
                      >
                        <Minus size={18} />
                      </button>
                      <span class="px-4 py-2 font-semibold min-w-[50px] text-center">
                        {item.quantity}
                      </span>
                      <button 
                        on:click={() => updateQuantity(item.id, 1)}
                        class="p-2 hover:bg-gray-100 rounded-r-lg"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                    
                    <div class="text-sm text-gray-500">
                      Subtotal: <span class="font-semibold text-gray-900">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          {/each}
        </div>
        
        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="card sticky top-4">
            <h2 class="text-xl font-semibold mb-4">Ringkasan Belanja</h2>
            
            <div class="space-y-3 mb-4">
              <div class="flex justify-between text-gray-600">
                <span>Subtotal ({$cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                <span class="font-medium">{formatPrice($cartTotal)}</span>
              </div>
              
              <div class="flex justify-between text-gray-600">
                <span>Ongkos Kirim</span>
                <span class="font-medium text-green-600">GRATIS</span>
              </div>
              
              <div class="border-t border-gray-200 pt-3">
                <div class="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span class="text-blue-600">{formatPrice($cartTotal)}</span>
                </div>
              </div>
            </div>
            
            <a href="/checkout" use:link class="btn-primary w-full block text-center mb-3">
              Lanjut ke Pembayaran
            </a>
            
            <a href="/shop" use:link class="btn-secondary w-full block text-center">
              Lanjut Belanja
            </a>
            
            <div class="mt-4 p-3 bg-blue-50 rounded-lg">
              <p class="text-sm text-blue-800">
                <strong>Gratis Ongkir</strong> untuk pembelian minimum Rp 100.000
              </p>
            </div>
          </div>
        </div>
      </div>
    {/if}
  </div>
</div>

<Footer />
