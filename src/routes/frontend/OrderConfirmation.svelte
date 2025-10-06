<script>
  import { link } from 'svelte-spa-router';
  import Navbar from '../../lib/components/frontend/Navbar.svelte';
  import Footer from '../../lib/components/frontend/Footer.svelte';
  import { CheckCircle, Package, Truck, Home } from 'lucide-svelte';
  
  // Simulasi order ID
  const orderId = '#ORD-' + Date.now().toString().slice(-8);
  const orderDate = new Date().toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
</script>

<Navbar />

<div class="min-h-screen bg-gray-50 py-12">
  <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
    <!-- Success Icon -->
    <div class="text-center mb-8">
      <div class="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
        <CheckCircle class="text-green-600" size={48} />
      </div>
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Pesanan Berhasil!</h1>
      <p class="text-gray-600">Terima kasih atas pesanan Anda</p>
    </div>

    <!-- Order Details Card -->
    <div class="card mb-8">
      <div class="border-b border-gray-200 pb-6 mb-6">
        <div class="flex justify-between items-start">
          <div>
            <p class="text-sm text-gray-600">Nomor Pesanan</p>
            <p class="text-2xl font-bold text-blue-600">{orderId}</p>
          </div>
          <div class="text-right">
            <p class="text-sm text-gray-600">Tanggal Pesanan</p>
            <p class="font-semibold">{orderDate}</p>
          </div>
        </div>
      </div>

      <div class="space-y-6">
        <!-- Order Status -->
        <div>
          <h2 class="text-lg font-semibold mb-4">Status Pesanan</h2>
          <div class="relative">
            <!-- Progress Line -->
            <div class="absolute top-6 left-6 right-6 h-0.5 bg-gray-200">
              <div class="h-full bg-blue-600 w-1/3"></div>
            </div>
            
            <!-- Steps -->
            <div class="relative flex justify-between">
              <!-- Step 1 - Active -->
              <div class="flex flex-col items-center">
                <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-2 relative z-10">
                  <CheckCircle class="text-white" size={24} />
                </div>
                <p class="text-sm font-medium text-blue-600">Pesanan Dibuat</p>
              </div>
              
              <!-- Step 2 - Inactive -->
              <div class="flex flex-col items-center">
                <div class="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2 relative z-10">
                  <Package class="text-gray-400" size={24} />
                </div>
                <p class="text-sm font-medium text-gray-400">Diproses</p>
              </div>
              
              <!-- Step 3 - Inactive -->
              <div class="flex flex-col items-center">
                <div class="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2 relative z-10">
                  <Truck class="text-gray-400" size={24} />
                </div>
                <p class="text-sm font-medium text-gray-400">Dikirim</p>
              </div>
              
              <!-- Step 4 - Inactive -->
              <div class="flex flex-col items-center">
                <div class="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mb-2 relative z-10">
                  <Home class="text-gray-400" size={24} />
                </div>
                <p class="text-sm font-medium text-gray-400">Selesai</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Next Steps -->
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 class="font-semibold text-blue-900 mb-2">Langkah Selanjutnya</h3>
          <ul class="space-y-2 text-sm text-blue-800">
            <li>• Kami akan mengirimkan konfirmasi pesanan ke email Anda</li>
            <li>• Pesanan Anda sedang diproses dan akan segera dikirim</li>
            <li>• Anda akan menerima nomor resi pengiriman setelah pesanan dikirim</li>
          </ul>
        </div>

        <!-- Payment Instructions -->
        <div class="border-t border-gray-200 pt-6">
          <h2 class="text-lg font-semibold mb-4">Instruksi Pembayaran</h2>
          <div class="bg-gray-50 rounded-lg p-4">
            <p class="text-sm text-gray-600 mb-3">Silakan transfer ke rekening berikut:</p>
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-sm text-gray-600">Bank</span>
                <span class="font-semibold">BCA</span>
              </div>
              <div class="flex justify-between">
                <span class="text-sm text-gray-600">No. Rekening</span>
                <span class="font-semibold">1234567890</span>
              </div>
              <div class="flex justify-between">
                <span class="text-sm text-gray-600">Atas Nama</span>
                <span class="font-semibold">MyStore Indonesia</span>
              </div>
            </div>
            <p class="text-xs text-gray-500 mt-4">
              * Mohon konfirmasi setelah melakukan pembayaran
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex gap-4 justify-center">
      <a href="/" use:link class="btn-secondary">
        Kembali ke Home
      </a>
      <a href="/shop" use:link class="btn-primary">
        Lanjut Belanja
      </a>
    </div>
  </div>
</div>

<Footer />
