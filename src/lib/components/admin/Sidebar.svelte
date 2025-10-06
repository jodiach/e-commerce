<script>
  import { link, location } from 'svelte-spa-router';
  import { 
    LayoutDashboard, 
    Package, 
    ShoppingCart, 
    Users, 
    Settings,
    LogOut 
  } from 'lucide-svelte';
  import { auth } from '../../stores/auth';

  const menuItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/products', icon: Package, label: 'Produk' },
    { path: '/admin/orders', icon: ShoppingCart, label: 'Pesanan' },
    { path: '/admin/customers', icon: Users, label: 'Pelanggan' },
    { path: '/admin/settings', icon: Settings, label: 'Pengaturan' }
  ];

  function isActive(path) {
    return $location === path;
  }

  function handleLogout() {
    auth.logout();
    window.location.href = '/';
  }
</script>

<aside class="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
  <!-- Logo -->
  <div class="p-6 border-b border-gray-800">
    <h1 class="text-2xl font-bold">Admin Panel</h1>
  </div>

  <!-- Menu -->
  <nav class="flex-1 p-4">
    <ul class="space-y-2">
      {#each menuItems as item}
        <li>
          <a
            href={item.path}
            use:link
            class="flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors {isActive(item.path) ? 'bg-blue-600' : 'hover:bg-gray-800'}"
          >
            <svelte:component this={item.icon} size={20} />
            <span>{item.label}</span>
          </a>
        </li>
      {/each}
    </ul>
  </nav>

  <!-- Bottom Actions -->
  <div class="mt-auto">
    <!-- Back to Store -->
    <div class="p-4 border-t border-gray-800">
      <a
        href="/"
        use:link
        class="flex items-center space-x-3 px-4 py-3 w-full rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors text-center justify-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span class="font-medium">Back to Store</span>
      </a>
    </div>
    
    <!-- Logout -->
    <div class="p-4 border-t border-gray-800">
      <button
        on:click={handleLogout}
        class="flex items-center space-x-3 px-4 py-3 w-full rounded-lg hover:bg-gray-800 transition-colors"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </div>
  </div>
</aside>