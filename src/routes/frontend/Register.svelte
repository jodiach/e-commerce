<script>
  import { push } from 'svelte-spa-router';
  import { auth } from '../../lib/stores/auth';
  import { Lock, Mail, User, Eye, EyeOff, Phone, MapPin } from 'lucide-svelte';
  
  let formData = {
    name: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: ''
  };
  
  let showPassword = false;
  let showConfirmPassword = false;
  let error = '';
  let loading = false;
  let success = false;
  
  async function handleRegister(e) {
    e.preventDefault();
    error = '';
    
    // Validasi
    if (formData.password !== formData.confirmPassword) {
      error = 'Password dan konfirmasi password tidak cocok';
      return;
    }
    
    if (formData.password.length < 6) {
      error = 'Password minimal 6 karakter';
      return;
    }
    
    loading = true;
    
    // Simulasi API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Buat user baru
    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      role: 'user', // Default role adalah user
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=10b981&color=fff`,
      createdAt: new Date().toISOString()
    };
    
    // Simpan ke localStorage (dalam produksi, kirim ke backend)
    const existingUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
    
    // Cek apakah email sudah terdaftar
    if (existingUsers.some(u => u.email === formData.email)) {
      error = 'Email sudah terdaftar';
      loading = false;
      return;
    }
    
    existingUsers.push({
      ...newUser,
      password: formData.password // Dalam produksi, hash password!
    });
    
    localStorage.setItem('registered_users', JSON.stringify(existingUsers));
    
    success = true;
    loading = false;
    
    // Auto login setelah 2 detik
    setTimeout(() => {
      auth.login(newUser);
      push('/');
    }, 2000);
  }
</script>

<svelte:head>
  <title>Register - ShopHub</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 py-12">
  <div class="max-w-2xl w-full">
    
    <!-- Back Button -->
    <div class="mb-6">
      <a href="#/login" class="text-white hover:text-slate-300 flex items-center text-sm">
        ← Kembali ke Login
      </a>
    </div>
    
    <div class="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
      <div class="text-center mb-8">
        <div class="bg-slate-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <User class="w-8 h-8 text-white" />
        </div>
        <h2 class="text-3xl font-bold text-gray-900">Buat Akun Baru</h2>
        <p class="text-gray-600 mt-2">Daftar untuk mulai berbelanja</p>
      </div>
      
      {#if success}
        <!-- Success Message -->
        <div class="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <div class="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
            </svg>
          </div>
          <h3 class="text-xl font-bold text-green-900 mb-2">Pendaftaran Berhasil!</h3>
          <p class="text-green-700">Anda akan dialihkan ke beranda...</p>
        </div>
      {:else}
        <!-- Register Form -->
        <form on:submit={handleRegister} class="space-y-5">
          <!-- Name Input -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
              Nama Lengkap
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User class="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="name"
                type="text"
                bind:value={formData.name}
                required
                placeholder="John Doe"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <!-- Email Input -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail class="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="email"
                type="email"
                bind:value={formData.email}
                required
                placeholder="your@email.com"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <!-- Phone Input -->
          <div>
            <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">
              Nomor Telepon
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone class="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="phone"
                type="tel"
                bind:value={formData.phone}
                required
                placeholder="+62 812-3456-7890"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <!-- Address Input -->
          <div>
            <label for="address" class="block text-sm font-medium text-gray-700 mb-2">
              Alamat
            </label>
            <div class="relative">
              <div class="absolute top-3 left-0 pl-3 flex items-start pointer-events-none">
                <MapPin class="h-5 w-5 text-gray-400" />
              </div>
              <textarea
                id="address"
                bind:value={formData.address}
                required
                rows="2"
                placeholder="Jl. Sudirman No. 123, Jakarta"
                class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              ></textarea>
            </div>
          </div>
          
          <!-- Password Input -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock class="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                bind:value={formData.password}
                required
                placeholder="Minimal 6 karakter"
                class="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
              <button
                type="button"
                on:click={() => showPassword = !showPassword}
                class="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                {#if showPassword}
                  <EyeOff class="h-5 w-5 text-gray-400 hover:text-gray-600" />
                {:else}
                  <Eye class="h-5 w-5 text-gray-400 hover:text-gray-600" />
                {/if}
              </button>
            </div>
          </div>
          
          <!-- Confirm Password Input -->
          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2">
              Konfirmasi Password
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock class="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                bind:value={formData.confirmPassword}
                required
                placeholder="Ulangi password"
                class="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
              />
              <button
                type="button"
                on:click={() => showConfirmPassword = !showConfirmPassword}
                class="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                {#if showConfirmPassword}
                  <EyeOff class="h-5 w-5 text-gray-400 hover:text-gray-600" />
                {:else}
                  <Eye class="h-5 w-5 text-gray-400 hover:text-gray-600" />
                {/if}
              </button>
            </div>
          </div>
          
          <!-- Terms & Conditions -->
          <div class="flex items-start">
            <input 
              id="terms" 
              type="checkbox" 
              required 
              class="mt-1 rounded border-gray-300 text-slate-600 focus:ring-slate-500"
            >
            <label for="terms" class="ml-2 text-sm text-gray-600">
              Saya setuju dengan <a href="#/terms" class="text-slate-600 hover:text-slate-800 font-medium">Syarat & Ketentuan</a> dan <a href="#/privacy" class="text-slate-600 hover:text-slate-800 font-medium">Kebijakan Privasi</a>
            </label>
          </div>
          
          <!-- Error Message -->
          {#if error}
            <div class="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center text-red-700">
              <svg class="w-5 h-5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
              </svg>
              <span class="text-sm font-medium">{error}</span>
            </div>
          {/if}
          
          <!-- Submit Button -->
          <button
            type="submit"
            disabled={loading}
            class="w-full bg-slate-700 text-white py-3 rounded-lg font-semibold hover:bg-slate-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {#if loading}
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Mendaftar...
            {:else}
              Daftar Sekarang
            {/if}
          </button>
        </form>
        
        <!-- Login Link -->
        <div class="mt-6 text-center">
          <p class="text-gray-600">
            Sudah punya akun?
            <a href="#/login" class="text-slate-600 hover:text-slate-800 font-semibold">
              Login di sini
            </a>
          </p>
        </div>
      {/if}
    </div>
  </div>
</div>
