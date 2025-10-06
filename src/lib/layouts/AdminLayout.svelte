<script>
  import Sidebar from '../components/admin/Sidebar.svelte';
  import Header from '../components/admin/Header.svelte';
  import ProtectedRoute from '../components/ProtectedRoute.svelte';
</script>

<ProtectedRoute requireAdmin={true}>
  <div class="flex min-h-screen bg-gray-100">
    <Sidebar />
    <div class="flex-1 flex flex-col">
      <Header />
      <main class="flex-1">
        <slot />
      </main>
    </div>
  </div>
</ProtectedRoute>
