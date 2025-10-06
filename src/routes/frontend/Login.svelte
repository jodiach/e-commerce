<script>
  console.log('Login component loaded!');
  import { push } from 'svelte-spa-router';
  import { auth } from '../../lib/stores/auth';
  
  let email = '';
  let password = '';
  let error = '';
  let loading = false;
  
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
  <div class="max-w-md w-full bg-white rounded-lg shadow-md p-8">
    <h1 class="text-3xl font-bold text-center mb-8">Login</h1>
    
    <!-- Quick Login Buttons -->
    <div class="mb-6 space-y-2">
      <p class="text-sm text-gray-600 text-center mb-3">Quick Login (Demo):</p>
      <button 
        type="button"
        on:click={() => quickLogin('admin@shophub.com')}
        class="w-full bg-blue-100 text-blue-700 py-2 px-4 rounded hover:bg-blue-200 transition text-sm"
      >
        🔐 Login as Admin (admin@shophub.com)
      </button>
      <button 
        type="button"
        on:click={() => quickLogin('user@shophub.com')}
        class="w-full bg-green-100 text-green-700 py-2 px-4 rounded hover:bg-green-200 transition text-sm"
      >
        👤 Login as User (user@shophub.com)
      </button>
    </div>
    
    <div class="border-t pt-6">
      <form on:submit={handleLogin} class="space-y-4">
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            id="email"
            type="email"
            bind:value={email}
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your email"
          />
        </div>
        
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            id="password"
            type="password"
            bind:value={password}
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your password"
          />
        </div>
        
        {#if error}
          <div class="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
            {error}
          </div>
        {/if}
        
        <button
          type="submit"
          disabled={loading}
          class="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? 'Loading...' : 'Sign In'}
        </button>
      </form>
      
      <div class="mt-6 text-center">
        <p class="text-gray-600 text-sm">
          Belum punya akun?
          <a href="#/register" class="text-blue-600 hover:text-blue-800 font-semibold">
            Daftar sekarang
          </a>
        </p>
      </div>
      
      <div class="mt-4 text-center">
        <a href="#/" class="text-sm text-gray-500 hover:text-gray-700">
          ← Kembali ke Beranda
        </a>
      </div>
    </div>
  </div>
</div>
