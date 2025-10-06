<script>
  import { onMount } from 'svelte';
  import AdminLayout from '../../lib/layouts/AdminLayout.svelte';
  import { Search, Mail, Phone, Eye, Edit, Trash2, Users, MapPin } from 'lucide-svelte';
  
  let customers = [];
  let searchQuery = '';
  let filterStatus = 'all';
  
  onMount(() => {
    // Simulasi data customers
    customers = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+62 812-3456-7890',
        address: 'Jl. Sudirman No. 123, Jakarta',
        totalOrders: 12,
        totalSpent: 15000000,
        joinDate: '2024-01-15',
        lastOrder: '2025-10-05',
        status: 'active'
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+62 813-4567-8901',
        address: 'Jl. Thamrin No. 456, Jakarta',
        totalOrders: 8,
        totalSpent: 8500000,
        joinDate: '2024-03-20',
        lastOrder: '2025-10-03',
        status: 'active'
      },
      {
        id: 3,
        name: 'Bob Wilson',
        email: 'bob@example.com',
        phone: '+62 814-5678-9012',
        address: 'Jl. Gatot Subroto No. 789, Jakarta',
        totalOrders: 5,
        totalSpent: 4200000,
        joinDate: '2024-06-10',
        lastOrder: '2025-09-28',
        status: 'active'
      },
      {
        id: 4,
        name: 'Alice Brown',
        email: 'alice@example.com',
        phone: '+62 815-6789-0123',
        address: 'Jl. Rasuna Said No. 321, Jakarta',
        totalOrders: 15,
        totalSpent: 18700000,
        joinDate: '2023-11-05',
        lastOrder: '2025-10-04',
        status: 'active'
      },
      {
        id: 5,
        name: 'Charlie Davis',
        email: 'charlie@example.com',
        phone: '+62 816-7890-1234',
        address: 'Jl. HR Rasuna Said No. 654, Jakarta',
        totalOrders: 2,
        totalSpent: 1200000,
        joinDate: '2024-08-12',
        lastOrder: '2025-08-20',
        status: 'inactive'
      }
    ];
  });
  
  function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  }
  
  function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  function getStatusColor(status) {
    return status === 'active' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-gray-100 text-gray-800';
  }
  
  function deleteCustomer(customerId) {
    if (confirm('Apakah Anda yakin ingin menghapus pelanggan ini?')) {
      customers = customers.filter(c => c.id !== customerId);
    }
  }
  
  $: filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || customer.status === filterStatus;
    return matchesSearch && matchesStatus;
  });
  
  $: stats = {
    total: customers.length,
    active: customers.filter(c => c.status === 'active').length,
    totalRevenue: customers.reduce((sum, c) => sum + c.totalSpent, 0),
    avgOrders: customers.length > 0 ? 
      (customers.reduce((sum, c) => sum + c.totalOrders, 0) / customers.length).toFixed(1) : 0
  };
</script>

<AdminLayout>
<div class="p-6 space-y-6">
  <!-- Header -->
  <div class="mb-6">
    <h1 class="text-3xl font-bold text-gray-900">Manajemen Pelanggan</h1>
    <p class="text-gray-600 mt-1">Kelola data dan informasi pelanggan</p>
  </div>
      
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div class="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">Total Pelanggan</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
            </div>
            <Users class="text-blue-500" size={32} />
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">Pelanggan Aktif</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{stats.active}</p>
            </div>
            <Users class="text-green-500" size={32} />
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow p-4 border-l-4 border-purple-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">Total Pendapatan</p>
              <p class="text-xl font-bold text-gray-900 mt-1">{formatPrice(stats.totalRevenue)}</p>
            </div>
            <Users class="text-purple-500" size={32} />
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-500 text-sm">Rata-rata Pesanan</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{stats.avgOrders}</p>
            </div>
            <Users class="text-yellow-500" size={32} />
          </div>
        </div>
      </div>
      
      <!-- Filters -->
      <div class="bg-white rounded-lg shadow p-4 mb-6">
        <div class="flex flex-col md:flex-row gap-4">
          <!-- Search -->
          <div class="flex-1 relative">
            <input
              type="text"
              bind:value={searchQuery}
              placeholder="Cari pelanggan berdasarkan nama atau email..."
              class="input-field pl-10"
            />
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>

          <!-- Status Filter -->
          <select bind:value={filterStatus} class="input-field md:w-48">
            <option value="all">Semua Status</option>
            <option value="active">Aktif</option>
            <option value="inactive">Tidak Aktif</option>
          </select>
        </div>
      </div>
      
      <!-- Customers Table -->
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pelanggan</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kontak</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Alamat</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Pesanan</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Belanja</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bergabung</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              {#each filteredCustomers as customer}
                <tr class="hover:bg-gray-50">
                  <td class="px-6 py-4">
                    <div class="flex items-center">
                      <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <span class="font-semibold text-blue-600">
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p class="font-medium text-gray-900">{customer.name}</p>
                        <p class="text-sm text-gray-500">ID: {customer.id}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4">
                    <div class="space-y-1">
                      <div class="flex items-center text-sm text-gray-600">
                        <Mail size={14} class="mr-2" />
                        {customer.email}
                      </div>
                      <div class="flex items-center text-sm text-gray-600">
                        <Phone size={14} class="mr-2" />
                        {customer.phone}
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex items-start text-sm text-gray-600 max-w-xs">
                      <MapPin size={14} class="mr-2 mt-0.5 flex-shrink-0" />
                      <span class="line-clamp-2">{customer.address}</span>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-center">
                    <span class="font-semibold text-gray-900">{customer.totalOrders}</span>
                  </td>
                  <td class="px-6 py-4 font-semibold text-gray-900">
                    {formatPrice(customer.totalSpent)}
                  </td>
                  <td class="px-6 py-4 text-gray-600">
                    {formatDate(customer.joinDate)}
                  </td>
                  <td class="px-6 py-4">
                    <span class="px-2 py-1 text-xs rounded-full {getStatusColor(customer.status)} capitalize">
                      {customer.status}
                    </span>
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex justify-end space-x-2">
                      <button class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg" title="Lihat Detail">
                        <Eye size={18} />
                      </button>
                      <button class="p-2 text-green-600 hover:bg-green-50 rounded-lg" title="Edit">
                        <Edit size={18} />
                      </button>
                      <button 
                        on:click={() => deleteCustomer(customer.id)}
                        class="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Hapus"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
           {#if filteredCustomers.length === 0}
        <div class="text-center py-12">
          <p class="text-gray-500">Tidak ada pelanggan yang ditemukan</p>
        </div>
      {/if}
    </div>
  </div>
</AdminLayout>
