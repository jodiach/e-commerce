<script>
  import { push } from 'svelte-spa-router';
  import { auth } from '../../lib/stores/auth';
  
  let email = '';
  let password = '';
  let showPassword = false;
  let error = '';
  let loading = false;
  
  // Demo users
  const users = [
    {
      id: 1,
      name: 'Admin User',
      email: 'admin@shophub.com',
      password: 'admin123',
      role: 'admin'
    },
    {
      id: 2,
      name: 'John Doe',
      email: 'user@shophub.com',
      password: 'user123',
      role: 'user'
    }
  ];
  
  async function handleLogin(e) {
    e.preventDefault();
    error = '';
    loading = true;
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      auth.login(userWithoutPassword);
      
      if (user.role === 'admin') {
        push('/admin');
      } else {
        push('/');
      }
    } else {
      error = 'Email atau password salah';
      loading = false;
    }
  }
  
  function quickLogin(userEmail) {
    const user = users.find(u => u.email === userEmail);
    if (user) {
      email = user.email;
      password = user.password;
    }
  }
</script>

<svelte:head>
  <title>Login - ShopHub</title>
</svelte:head>

<div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
  <div class="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
    
    <!-- Header -->
    <div class="text-center mb-8">
      <h1 class="text-3xl font-bold text-gray-900">ShopHub</h1>
      <p class="text-gray-600 mt-2">Login ke akun Anda</p>
    </div>
    
    <!-- Quick Login Buttons -->
    <div class="mb-6 space-y-2">
      <p class="text-sm text-gray-600 text-center mb-3">Quick Login (Demo):</p>
      <button
        on:click={() => quickLogin('admin@shophub.com')}
        type="button"
        class="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
      >
        🔐 Login as Admin
      </button>
      <button
        on:click={() => quickLogin('user@shophub.com')}
        type="button"
        class="w-full bg-green-50 hover:bg-green-100 text-green-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
      >
        👤 Login as User
      </button>
    </div>
    
    <div class="relative mb-6">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t border-gray-300"></div>
      </div>
      <div class="relative flex justify-center text-sm">
        <span class="px-2 bg-white text-gray-500">Atau login manual</span>
      </div>
    </div>
    
    <!-- Login Form -->
    <form on:submit={handleLogin} class="space-y-4">
      
      <!-- Email -->
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          id="email"
          type="email"
          bind:value={email}
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="nama@email.com"
        />
      </div>
      
      <!-- Password -->
      <div>
        <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <div class="relative">
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            bind:value={password}
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="••••••••"
          />
          <button
            type="button"
            on:click={() => showPassword = !showPassword}
            class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
          >
            {showPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        </div>
      </div>
      
      <!-- Error Message -->
      {#if error}
        <div class="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
          ⚠️ {error}
        </div>
      {/if}
      
      <!-- Submit Button -->
      <button
        type="submit"
        disabled={loading}
        class="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {#if loading}
          Loading...
        {:else}
          Sign In
        {/if}
      </button>
    </form>
    
    <!-- Demo Info -->
    <div class="mt-6 p-4 bg-gray-50 rounded-lg">
      <p class="text-xs text-gray-600 font-semibold mb-2">Demo Accounts:</p>
      <div class="text-xs text-gray-600 space-y-1">
        <p>👨‍💼 <strong>Admin:</strong> admin@shophub.com / admin123</p>
        <p>👤 <strong>User:</strong> user@shophub.com / user123</p>
      </div>
    </div>
    
    <!-- Register Link -->
    <div class="mt-6 text-center">
      <p class="text-sm text-gray-600">
        Belum punya akun?
        <a href="#/register" class="text-blue-600 hover:text-blue-800 font-semibold">
          Daftar sekarang
        </a>
      </p>
    </div>
    
    <!-- Back to Home -->
    <div class="mt-4 text-center">
      <a href="#/" class="text-sm text-gray-500 hover:text-gray-700">
        ← Kembali ke Beranda
      </a>
    </div>
  </div>
</div>
