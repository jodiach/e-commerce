
<script>
  import { auth } from '../stores/auth';
  import { push } from 'svelte-spa-router';
  import { onMount } from 'svelte';
  
  export let requireAdmin = false;
  
  onMount(() => {
    // Cek apakah user sudah login
    if (!$auth.isAuthenticated) {
      alert('Silakan login terlebih dahulu');
      push('/login');
      return;
    }
    
    // Cek apakah butuh akses admin
    if (requireAdmin && !$auth.isAdmin) {
      alert('Akses ditolak. Hanya admin yang diizinkan.');
      push('/');
      return;
    }
  });
</script>

{#if $auth.isAuthenticated}
  {#if requireAdmin}
    {#if $auth.isAdmin}
      <slot />
    {:else}
      <div class="min-h-screen flex items-center justify-center bg-gray-100">
        <div class="bg-white p-8 rounded-lg shadow-md text-center">
          <div class="text-6xl mb-4">🚫</div>
          <h1 class="text-2xl font-bold text-gray-900 mb-2">Akses Ditolak</h1>
          <p class="text-gray-600 mb-6">Anda tidak memiliki izin untuk mengakses halaman ini.</p>
          <a href="#/" class="bg-slate-700 text-white px-6 py-2 rounded-lg hover:bg-slate-600">
            Kembali ke Beranda
          </a>
        </div>
      </div>
    {/if}
  {:else}
    <slot />
  {/if}
{:else}
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-8 rounded-lg shadow-md text-center">
      <div class="text-6xl mb-4">🔒</div>
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Login Required</h1>
      <p class="text-gray-600 mb-6">Silakan login untuk mengakses halaman ini.</p>
      <a href="#/login" class="bg-slate-700 text-white px-6 py-2 rounded-lg hover:bg-slate-600">
        Login Sekarang
      </a>
    </div>
  </div>
{/if}
