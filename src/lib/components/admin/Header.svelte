<script>
  import { Bell, Search, User } from 'lucide-svelte';
  import { auth } from '../../stores/auth';
</script>

<header class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
  <div class="flex items-center justify-between px-6 py-4">
    <!-- Search -->
    <div class="flex-1 max-w-lg">
      <div class="relative">
        <input
          type="text"
          placeholder="Cari..."
          class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
      </div>
    </div>

    <!-- Right Section -->
    <div class="flex items-center space-x-4">
      <!-- Notifications -->
      <button class="relative p-2 hover:bg-gray-100 rounded-lg">
        <Bell size={20} class="text-gray-600" />
        <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
      </button>

      <!-- User Menu -->
      <div class="flex items-center space-x-3 px-3 py-2 hover:bg-gray-100 rounded-lg cursor-pointer">
        <div class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
          <User size={18} class="text-white" />
        </div>
        <div class="hidden sm:block">
          <p class="text-sm font-semibold">{$auth.user?.name || 'Admin'}</p>
          <p class="text-xs text-gray-500">{$auth.user?.role || 'Administrator'}</p>
        </div>
      </div>
    </div>
  </div>
</header>