<script>
  import { format } from 'date-fns';
  
  export let orders = [];
  
  function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  }
  
  function getStatusColor(status) {
    const colors = {
      completed: 'bg-green-100 text-green-800',
      processing: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  }
</script>

<div class="bg-white rounded-lg shadow overflow-hidden">
  <div class="px-6 py-4 border-b border-gray-200">
    <h3 class="text-lg font-semibold">Pesanan Terbaru</h3>
  </div>
  
  <div class="overflow-x-auto">
    <table class="w-full">
      <thead class="bg-gray-50">
        <tr>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID Pesanan</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pelanggan</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tanggal</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        {#each orders as order}
          <tr class="hover:bg-gray-50">
            <td class="px-6 py-4">
              <span class="font-semibold text-blue-600">{order.id}</span>
            </td>
            <td class="px-6 py-4">
              <p class="font-medium text-gray-900">{order.customer}</p>
            </td>
            <td class="px-6 py-4 text-gray-600">
              {typeof order.date === 'string' ? order.date : format(order.date, 'dd MMM yyyy')}
            </td>
            <td class="px-6 py-4 font-semibold text-gray-900">
              {formatPrice(order.total)}
            </td>
            <td class="px-6 py-4">
              <span class="px-2 py-1 text-xs rounded-full {getStatusColor(order.status)} capitalize">
                {order.status}
              </span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
  
  {#if orders.length === 0}
    <div class="text-center py-8 text-gray-500">
      Tidak ada pesanan
    </div>
  {/if}
</div>
