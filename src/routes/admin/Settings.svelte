<script>
  import { onMount } from 'svelte';
  import AdminLayout from '../../lib/layouts/AdminLayout.svelte';
  import { Save, Upload } from 'lucide-svelte';
  
  let settings = {
    storeName: 'MyStore',
    storeEmail: 'info@mystore.com',
    storePhone: '+62 812-3456-7890',
    storeAddress: 'Jl. Sudirman No. 123, Jakarta',
    currency: 'IDR',
    taxRate: 10,
    shippingFee: 15000,
    freeShippingMin: 100000,
    logo: '',
    notifications: {
      email: true,
      sms: false,
      push: true
    }
  };
  
  let saved = false;
  
  function handleSave() {
    // Simulasi save settings
    console.log('Settings saved:', settings);
    saved = true;
    setTimeout(() => {
      saved = false;
    }, 3000);
  }
  
  function handleLogoUpload(event) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        settings.logo = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }
</script>

<AdminLayout>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Pengaturan</h1>
        <p class="text-gray-600 mt-1">Kelola pengaturan toko Anda</p>
      </div>
      <button on:click={handleSave} class="btn-primary flex items-center gap-2">
        <Save size={20} />
        Simpan Pengaturan
      </button>
    </div>

    {#if saved}
      <div class="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
        ✓ Pengaturan berhasil disimpan
      </div>
    {/if}

    <!-- Settings Tabs -->
    <div class="grid lg:grid-cols-3 gap-6">
      <!-- General Settings -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Store Information -->
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold mb-4">Informasi Toko</h2>
          
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Nama Toko
              </label>
              <input
                type="text"
                bind:value={settings.storeName}
                class="input-field"
                placeholder="Nama toko Anda"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                bind:value={settings.storeEmail}
                class="input-field"
                placeholder="email@toko.com"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Telepon
              </label>
              <input
                type="tel"
                bind:value={settings.storePhone}
                class="input-field"
                placeholder="+62 xxx-xxxx-xxxx"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Alamat
              </label>
              <textarea
                bind:value={settings.storeAddress}
                class="input-field"
                rows="3"
                placeholder="Alamat lengkap toko"
              ></textarea>
            </div>
          </div>
        </div>

        <!-- Payment & Shipping -->
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold mb-4">Pembayaran & Pengiriman</h2>
          
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Mata Uang
              </label>
              <select bind:value={settings.currency} class="input-field">
                <option value="IDR">IDR - Indonesian Rupiah</option>
                <option value="USD">USD - US Dollar</option>
                <option value="EUR">EUR - Euro</option>
              </select>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Tarif Pajak (%)
              </label>
              <input
                type="number"
                bind:value={settings.taxRate}
                class="input-field"
                min="0"
                max="100"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Biaya Pengiriman (Rp)
              </label>
              <input
                type="number"
                bind:value={settings.shippingFee}
                class="input-field"
                min="0"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Minimum Gratis Ongkir (Rp)
              </label>
              <input
                type="number"
                bind:value={settings.freeShippingMin}
                class="input-field"
                min="0"
              />
            </div>
          </div>
        </div>

        <!-- Notifications -->
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold mb-4">Notifikasi</h2>
          
          <div class="space-y-4">
            <label class="flex items-center">
              <input
                type="checkbox"
                bind:checked={settings.notifications.email}
                class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span class="ml-3 text-sm text-gray-700">Notifikasi Email</span>
            </label>
            
            <label class="flex items-center">
              <input
                type="checkbox"
                bind:checked={settings.notifications.sms}
                class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span class="ml-3 text-sm text-gray-700">Notifikasi SMS</span>
            </label>
            
            <label class="flex items-center">
              <input
                type="checkbox"
                bind:checked={settings.notifications.push}
                class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span class="ml-3 text-sm text-gray-700">Push Notification</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Logo Upload -->
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold mb-4">Logo Toko</h2>
          
          <div class="space-y-4">
            {#if settings.logo}
              <div class="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <img src={settings.logo} alt="Store Logo" class="w-full h-full object-contain" />
              </div>
            {:else}
              <div class="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                <Upload class="text-gray-400" size={48} />
              </div>
            {/if}
            
            <label class="btn-secondary w-full cursor-pointer text-center">
              <input
                type="file"
                accept="image/*"
                on:change={handleLogoUpload}
                class="hidden"
              />
              Upload Logo
            </label>
          </div>
        </div>

        <!-- Quick Stats -->
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-xl font-semibold mb-4">Ringkasan</h2>
          
          <div class="space-y-3">
            <div class="flex justify-between">
              <span class="text-gray-600">Versi</span>
              <span class="font-semibold">1.0.0</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Database</span>
              <span class="font-semibold text-green-600">Connected</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Storage</span>
              <span class="font-semibold">2.4 GB / 10 GB</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</AdminLayout>
