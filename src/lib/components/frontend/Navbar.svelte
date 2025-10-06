<script>
  import { link } from 'svelte-spa-router';
  import { ShoppingCart, Search, Menu, User, Settings, LogOut, LogIn } from 'lucide-svelte';
  import { cartCount } from '../../stores/cart';
  import { auth } from '../../stores/auth';

  let searchQuery = '';
  let mobileMenuOpen = false;
  
  function handleLogout() {
    if (confirm('Apakah Anda yakin ingin logout?')) {
      auth.logout();
      window.location.href = '#/';
    }
  }
</script>

<nav class="bg-white shadow-md sticky top-0 z-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16">
      <!-- Logo -->
      <div class="flex-shrink-0">
        <a href="/" use:link class="text-2xl font-bold text-blue-600">
          MyStore
        </a>
      </div>

      <!-- Search Bar (Desktop) -->
      <div class="hidden md:flex flex-1 max-w-md mx-8">
        <div class="relative w-full">
          <input
            type="text"
            bind:value={searchQuery}
            placeholder="Cari produk..."
            class="input-field pl-10"
          />
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        </div>
      </div>

      <!-- Desktop Menu -->
      <div class="hidden md:flex items-center space-x-6">
        <a href="/" use:link class="text-gray-700 hover:text-blue-600 transition-colors">
          Home
        </a>
        <a href="/shop" use:link class="text-gray-700 hover:text-blue-600 transition-colors">
          Shop
        </a>
        <a href="/deals" use:link class="text-gray-700 hover:text-blue-600 transition-colors font-semibold">
          Deals 🔥
        </a>
        <a href="/cart" use:link class="relative">
          <ShoppingCart class="text-gray-700 hover:text-blue-600 transition-colors" size={24} />
          {#if $cartCount > 0}
            <span class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {$cartCount}
            </span>
          {/if}
        </a>
        
        {#if $auth.isAuthenticated}
          <!-- User Menu (Logged In) -->
          <div class="relative group">
            <button class="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors">
              <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span class="text-sm font-semibold text-blue-600">
                  {$auth.user?.name?.charAt(0) || 'U'}
                </span>
              </div>
              <span class="font-medium">{$auth.user?.name}</span>
            </button>
            
            <!-- Dropdown Menu -->
            <div class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <div class="py-2">
                <div class="px-4 py-2 border-b border-gray-200">
                  <p class="text-sm font-semibold text-gray-900">{$auth.user?.name}</p>
                  <p class="text-xs text-gray-500">{$auth.user?.email}</p>
                  <span class="inline-block mt-1 px-2 py-0.5 text-xs rounded-full {$auth.isAdmin ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}">
                    {$auth.isAdmin ? 'Admin' : 'User'}
                  </span>
                </div>
                <a href="/account" use:link class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Profile Saya
                </a>
                <a href="/orders" use:link class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Pesanan Saya
                </a>
                {#if $auth.isAdmin}
                  <a href="/admin" use:link class="block px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 font-medium">
                    <Settings size={14} class="inline mr-2" />
                    Admin Panel
                  </a>
                {/if}
                <button on:click={handleLogout} class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 border-t border-gray-200">
                  <LogOut size={14} class="inline mr-2" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        {:else}
          <!-- Login Button (Not Logged In) -->
          <a href="/login" use:link class="flex items-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors">
            <LogIn size={18} />
            <span class="font-medium">Login</span>
          </a>
        {/if}
      </div>

      <!-- Mobile Menu Button -->
      <button 
        class="md:hidden p-2"
        on:click={() => mobileMenuOpen = !mobileMenuOpen}
      >
        <Menu size={24} />
      </button>
    </div>
  </div>

  <!-- Mobile Menu -->
  {#if mobileMenuOpen}
    <div class="md:hidden border-t">
      <div class="px-4 py-3 space-y-3">
        <input
          type="text"
          bind:value={searchQuery}
          placeholder="Cari produk..."
          class="input-field"
        />
        <a href="/" use:link class="block py-2 text-gray-700">Home</a>
        <a href="/shop" use:link class="block py-2 text-gray-700">Shop</a>
        <a href="/deals" use:link class="block py-2 text-gray-700 font-semibold">Deals 🔥</a>
        <a href="/cart" use:link class="block py-2 text-gray-700">Cart ({$cartCount})</a>
        
        {#if $auth.isAuthenticated}
          <div class="border-t border-gray-200 pt-3 mt-3">
            <div class="flex items-center space-x-3 mb-3">
              <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span class="font-semibold text-blue-600">
                  {$auth.user?.name?.charAt(0) || 'U'}
                </span>
              </div>
              <div>
                <p class="font-medium text-gray-900">{$auth.user?.name}</p>
                <span class="text-xs px-2 py-0.5 rounded-full {$auth.isAdmin ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}">
                  {$auth.isAdmin ? 'Admin' : 'User'}
                </span>
              </div>
            </div>
            <a href="/account" use:link class="block py-2 text-gray-700">Profile Saya</a>
            <a href="/orders" use:link class="block py-2 text-gray-700">Pesanan Saya</a>
            {#if $auth.isAdmin}
              <a href="/admin" use:link class="block py-2 px-4 bg-blue-600 text-white rounded-lg text-center font-medium mb-2">
                Admin Panel
              </a>
            {/if}
            <button on:click={handleLogout} class="w-full text-left py-2 text-red-600 font-medium">
              <LogOut size={16} class="inline mr-2" />
              Logout
            </button>
          </div>
        {:else}
          <a href="/login" use:link class="block py-2 px-4 bg-slate-700 text-white rounded-lg text-center font-medium">
            Login
          </a>
          <a href="/register" use:link class="block py-2 text-center text-gray-700">
            Daftar Akun Baru
          </a>
        {/if}
      </div>
    </div>
  {/if}
</nav>