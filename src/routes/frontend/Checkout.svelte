<script>
  import { push } from 'svelte-spa-router';
  import Navbar from '../../lib/components/frontend/Navbar.svelte';
  import Footer from '../../lib/components/frontend/Footer.svelte';
  import { cart, cartTotal } from '../../lib/stores/cart';
  import { ShoppingBag, CreditCard, MapPin } from 'lucide-svelte';
  
  let formData = {
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'transfer'
  };
  
  let shippingFee = 15000;
  let tax = 0;
  
  $: tax = $cartTotal * 0.1; // 10% tax
  $: total = $cartTotal + shippingFee + tax;
  
  function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  }
  
  function handleSubmit(e) {
    e.preventDefault();
    
    // Validasi form
    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      alert('Mohon lengkapi semua data');
      return;
    }
    
    // Simulasi proses order
    const orderId = 'ORD-' + Date.now();
    console.log('Order submitted:', { orderId, formData, items: $cart, total });
    
    // Clear cart
    cart.clear();
    
    // Redirect ke order confirmation
    push('/order-confirmation');
  }
</script>

<Navbar />

<div class="min-h-screen bg-gray-50 py-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold mb-8">Checkout</h1>
    
    {#if $cart.length === 0}
      <div class="card text-center py-16">
        <ShoppingBag class="mx-auto mb-4 text-gray-400" size={64} />
        <p class="text-gray-500 text-lg mb-4">Keranjang Anda kosong</p>
        <a href="/shop" class="btn-primary inline-block">
          Mulai Belanja
        </a>
      </div>
    {:else}
      <form on:submit={handleSubmit} class="grid lg:grid-cols-3 gap-8">
        <!-- Form Section -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Shipping Information -->
          <div class="card">
            <div class="flex items-center gap-3 mb-6">
              <MapPin class="text-blue-600" size={24} />
              <h2 class="text-xl font-semibold">Informasi Pengiriman</h2>
            </div>
            
            <div class="grid md:grid-cols-2 gap-4">
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  bind:value={formData.name}
                  required
                  class="input-field"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  bind:value={formData.email}
                  required
                  class="input-field"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Telepon *
                </label>
                <input
                  type="tel"
                  bind:value={formData.phone}
                  required
                  class="input-field"
                  placeholder="+62 812-3456-7890"
                />
              </div>
              
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Alamat Lengkap *
                </label>
                <textarea
                  bind:value={formData.address}
                  required
                  class="input-field"
                  rows="3"
                  placeholder="Jl. Example No. 123"
                ></textarea>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Kota *
                </label>
                <input
                  type="text"
                  bind:value={formData.city}
                  required
                  class="input-field"
                  placeholder="Jakarta"
                />
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Kode Pos *
                </label>
                <input
                  type="text"
                  bind:value={formData.postalCode}
                  required
                  class="input-field"
                  placeholder="12345"
                />
              </div>
            </div>
          </div>

          <!-- Payment Method -->
          <div class="card">
            <div class="flex items-center gap-3 mb-6">
              <CreditCard class="text-blue-600" size={24} />
              <h2 class="text-xl font-semibold">Metode Pembayaran</h2>
            </div>
            
            <div class="space-y-3">
              <label class="flex items-center p-4 border-2 rounded-lg cursor-pointer {formData.paymentMethod === 'transfer' ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}">
                <input
                  type="radio"
                  bind:group={formData.paymentMethod}
                  value="transfer"
                  class="w-4 h-4 text-blue-600"
                />
                <span class="ml-3 font-medium">Transfer Bank</span>
              </label>
              
              <label class="flex items-center p-4 border-2 rounded-lg cursor-pointer {formData.paymentMethod === 'cod' ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}">
                <input
                  type="radio"
                  bind:group={formData.paymentMethod}
                  value="cod"
                  class="w-4 h-4 text-blue-600"
                />
                <span class="ml-3 font-medium">COD (Cash on Delivery)</span>
              </label>
              
              <label class="flex items-center p-4 border-2 rounded-lg cursor-pointer {formData.paymentMethod === 'ewallet' ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}">
                <input
                  type="radio"
                  bind:group={formData.paymentMethod}
                  value="ewallet"
                  class="w-4 h-4 text-blue-600"
                />
                <span class="ml-3 font-medium">E-Wallet (GoPay, OVO, Dana)</span>
              </label>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="lg:col-span-1">
          <div class="card sticky top-6">
            <h2 class="text-xl font-semibold mb-6">Ringkasan Pesanan</h2>
            
            <!-- Cart Items -->
            <div class="space-y-3 mb-6 pb-6 border-b border-gray-200">
              {#each $cart as item}
                <div class="flex gap-3">
                  <img src={item.image} alt={item.name} class="w-16 h-16 object-cover rounded" />
                  <div class="flex-1">
                    <p class="font-medium text-sm">{item.name}</p>
                    <p class="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <p class="font-semibold text-sm">{formatPrice(item.price * item.quantity)}</p>
                </div>
              {/each}
            </div>
            
            <!-- Price Breakdown -->
            <div class="space-y-3 mb-6 pb-6 border-b border-gray-200">
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Subtotal</span>
                <span class="font-semibold">{formatPrice($cartTotal)}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Biaya Pengiriman</span>
                <span class="font-semibold">{formatPrice(shippingFee)}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Pajak (10%)</span>
                <span class="font-semibold">{formatPrice(tax)}</span>
              </div>
            </div>
            
            <!-- Total -->
            <div class="flex justify-between mb-6">
              <span class="text-lg font-semibold">Total</span>
              <span class="text-2xl font-bold text-blue-600">{formatPrice(total)}</span>
            </div>
            
            <!-- Submit Button -->
            <button type="submit" class="btn-primary w-full">
              Proses Pesanan
            </button>
          </div>
        </div>
      </form>
    {/if}
  </div>
</div>

<Footer />
