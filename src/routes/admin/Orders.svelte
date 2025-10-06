<script>
  import { onMount, onDestroy } from 'svelte';
  import AdminLayout from '../../lib/layouts/AdminLayout.svelte';
  import { Search, Eye, Printer, X } from 'lucide-svelte';
  import { format } from 'date-fns';
  import { orders as ordersStore, updateOrderStatus } from '../../lib/stores/orders';
  import html2pdf from 'html2pdf.js';

  // --- Variabel State ---
  let queryPencarian = ''; // Untuk menyimpan input pencarian
  let filterStatus = 'all'; // Untuk filter status pesanan
  let tampilkanModalPesanan = false; // Kontrol visibilitas modal detail
  let pesananDipilih = null; // Menyimpan data pesanan yang sedang dilihat

  // --- Subscription ke Store Pesanan ---
  let daftarPesanan = [];
  const berhentiBerlangganan = ordersStore.subscribe(value => {
    daftarPesanan = value;
  });

  onMount(() => {
    // Pesanan sudah dimuat dari localStorage secara otomatis oleh store
    console.log('Halaman Manajemen Pesanan dimuat.');
  });

  // --- Cleanup subscription saat komponen dihancurkan ---
  onDestroy(() => {
    berhentiBerlangganan();
  });

  // --- Fungsi Utilitas ---
  function formatHarga(harga) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(harga);
  }

  function getWarnaStatus(status) {
    const warna = {
      completed: 'bg-green-100 text-green-800',
      processing: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return warna[status] || 'bg-gray-100 text-gray-800';
  }

  // --- Fungsi Aksi ---
  async function handlePerbaruiStatus(pesananId, statusBaru) {
    await updateOrderStatus(pesananId, statusBaru);
  }

  function lihatPesanan(pesanan) {
    pesananDipilih = pesanan;
    tampilkanModalPesanan = true;
  }

  function tutupModal() {
    tampilkanModalPesanan = false;
    pesananDipilih = null;
  }

  /**
   * Fungsi untuk mencetak invoice pesanan ke dalam format PDF.
   * Menggunakan window.print() dari iframe untuk menghindari masalah oklch.
   * @param {object} pesanan - Objek data pesanan yang akan dicetak.
   */
  async function cetakPesanan(pesanan) {
    // Buat iframe untuk print
    const iframe = document.createElement('iframe');
    iframe.style.cssText = 'position: absolute; left: -9999px; width: 210mm; height: 297mm;';
    document.body.appendChild(iframe);
    
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    const iframeWin = iframe.contentWindow;
    
    // Tulis HTML dengan print styles
    iframeDoc.open();
    iframeDoc.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>Invoice ${pesanan.id}</title>
        <style>
          @media print {
            @page { margin: 20mm; }
            body { margin: 0; }
          }
          
          * { 
            margin: 0; 
            padding: 0; 
            box-sizing: border-box;
          }
          
          body { 
            font-family: Arial, Helvetica, sans-serif;
            color: rgb(0, 0, 0);
            background: rgb(255, 255, 255);
            padding: 20px;
            line-height: 1.6;
          }
          
          .invoice-container {
            max-width: 700px;
            margin: 0 auto;
          }
          
          h1 {
            text-align: center;
            margin-bottom: 30px;
            color: rgb(37, 99, 235);
            font-size: 28px;
            font-weight: bold;
          }
          
          .section {
            border: 1px solid rgb(204, 204, 204);
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 20px;
            page-break-inside: avoid;
          }
          
          h2 {
            margin: 0 0 15px 0;
            color: rgb(55, 65, 81);
            font-size: 18px;
            font-weight: bold;
          }
          
          p {
            margin: 8px 0;
            color: rgb(0, 0, 0);
          }
          
          strong {
            font-weight: 700;
          }
          
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
          }
          
          th, td {
            border: 1px solid rgb(204, 204, 204);
            padding: 10px;
            text-align: left;
          }
          
          th {
            background: rgb(243, 244, 246);
            font-weight: bold;
          }
          
          .text-right {
            text-align: right;
          }
          
          .summary-table {
            border: none;
          }
          
          .summary-table td {
            border: none;
            padding: 4px 0;
          }
          
          .total-row {
            border-top: 2px solid rgb(0, 0, 0);
            font-weight: bold;
            font-size: 20px;
          }
          
          .total-row td {
            padding-top: 10px;
          }
        </style>
      </head>
      <body>
      <body>
        <div class="invoice-container">
          
          <h1>INVOICE PESANAN</h1>
          
          <div class="section">
            <h2>Detail Pesanan</h2>
            <p><strong>ID Pesanan:</strong> ${pesanan.id}</p>
            <p><strong>Tanggal:</strong> ${format(pesanan.date, 'dd MMMM yyyy')}</p>
            <p><strong>Status:</strong> ${pesanan.status.toUpperCase()}</p>
          </div>

          <div class="section">
            <h2>Informasi Pelanggan</h2>
            <p><strong>Nama:</strong> ${pesanan.customer}</p>
            <p><strong>Email:</strong> ${pesanan.email}</p>
            <p><strong>Telepon:</strong> ${pesanan.phone}</p>
            <p><strong>Alamat:</strong> ${pesanan.address}</p>
          </div>

          <div class="section">
            <h2>Detail Produk</h2>
            <table>
              <thead>
                <tr>
                  <th>Produk</th>
                  <th class="text-right">Qty</th>
                  <th class="text-right">Harga</th>
                  <th class="text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                ${pesanan.items.map(item => `
                  <tr>
                    <td>${item.name}</td>
                    <td class="text-right">${item.quantity}</td>
                    <td class="text-right">${formatHarga(item.price)}</td>
                    <td class="text-right">${formatHarga(item.price * item.quantity)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div class="section">
            <h2>Ringkasan Pembayaran</h2>
            <table class="summary-table">
              <tr>
                <td>Subtotal:</td>
                <td class="text-right"><strong>${formatHarga(pesanan.total - pesanan.shippingFee)}</strong></td>
              </tr>
              <tr>
                <td>Ongkos Kirim:</td>
                <td class="text-right"><strong>${formatHarga(pesanan.shippingFee)}</strong></td>
              </tr>
              <tr class="total-row">
                <td>TOTAL:</td>
                <td class="text-right">${formatHarga(pesanan.total)}</td>
              </tr>
            </table>
            <p style="margin-top: 20px;"><strong>Metode Pembayaran:</strong> ${pesanan.paymentMethod.toUpperCase()}</p>
          </div>
          
        </div>
      </body>
      </html>
    `);
    iframeDoc.close();

    // Tunggu selesai render
    await new Promise(resolve => setTimeout(resolve, 300));

    try {
      console.log('Membuka dialog print untuk invoice...');
      
      // Trigger print dialog dari iframe
      iframeWin.focus();
      iframeWin.print();
      
      console.log('Print dialog berhasil dibuka!');
    } catch (error) {
      console.error("Detail error print:", error);
      alert('Terjadi kesalahan saat membuka print dialog.\n\nError: ' + (error.message || 'Unknown error'));
    } finally {
      // Hapus iframe setelah beberapa saat (beri waktu untuk print)
      setTimeout(() => {
        if (iframe && iframe.parentNode) {
          document.body.removeChild(iframe);
        }
      }, 1000);
    }
  }

  // --- Reactive Statement untuk Filter ---
  $: pesananTersaring = daftarPesanan.filter(pesanan => {
    const cocokPencarian = pesanan.id.toLowerCase().includes(queryPencarian.toLowerCase()) ||
                           pesanan.customer.toLowerCase().includes(queryPencarian.toLowerCase());
    const cocokStatus = filterStatus === 'all' || pesanan.status === filterStatus;
    return cocokPencarian && cocokStatus;
  });
</script>

<AdminLayout>
  <div class="p-6 space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Manajemen Pesanan</h1>
      <p class="text-gray-600 mt-1">Kelola dan lacak semua pesanan pelanggan</p>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-lg shadow p-4">
      <div class="flex flex-col md:flex-row gap-4">
        <!-- Search -->
        <div class="flex-1 relative">
          <input
            type="text"
            bind:value={queryPencarian}
            placeholder="Cari pesanan atau pelanggan..."
            class="input-field pl-10"
          />
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        </div>

        <!-- Status Filter -->
        <select bind:value={filterStatus} class="input-field md:w-48">
          <option value="all">Semua Status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
    </div>

    <!-- Orders Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 border-b border-gray-200">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID Pesanan</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pelanggan</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tanggal</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Items</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            {#each pesananTersaring as pesanan (pesanan.id)}
              <tr class="hover:bg-gray-50">
                <td class="px-6 py-4">
                  <span class="font-semibold text-blue-600">{pesanan.id}</span>
                </td>
                <td class="px-6 py-4">
                  <div>
                    <p class="font-medium text-gray-900">{pesanan.customer}</p>
                    <p class="text-sm text-gray-500">{pesanan.email}</p>
                  </div>
                </td>
                <td class="px-6 py-4 text-gray-600">
                  {format(pesanan.date, 'dd MMM yyyy')}
                </td>
                <td class="px-6 py-4 text-gray-600">{pesanan.items.length} items</td>
                <td class="px-6 py-4 font-semibold text-gray-900">
                  {formatHarga(pesanan.total)}
                </td>
                <td class="px-6 py-4">
                  <select
                    value={pesanan.status}
                    on:change={(e) => handlePerbaruiStatus(pesanan.id, e.currentTarget.value)}
                    class="px-3 py-1 text-sm rounded-full {getWarnaStatus(pesanan.status)} border-0 font-medium capitalize cursor-pointer"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td class="px-6 py-4">
                  <div class="flex justify-end space-x-2">
                    <button class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg" on:click={() => lihatPesanan(pesanan)} title="Lihat Detail">
                      <Eye size={18} />
                    </button>
                    <button class="p-2 text-gray-600 hover:bg-gray-50 rounded-lg" on:click={() => cetakPesanan(pesanan)} title="Cetak Invoice">
                      <Printer size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      {#if pesananTersaring.length === 0}
        <div class="text-center py-12">
          <p class="text-gray-500">Tidak ada pesanan yang ditemukan</p>
        </div>
      {/if}
    </div>

    <!-- Stats Summary -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
        <p class="text-yellow-800 text-sm font-medium">Pending</p>
        <p class="text-2xl font-bold text-yellow-900 mt-1">
          {daftarPesanan.filter(o => o.status === 'pending').length}
        </p>
      </div>
      <div class="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <p class="text-blue-800 text-sm font-medium">Processing</p>
        <p class="text-2xl font-bold text-blue-900 mt-1">
          {daftarPesanan.filter(o => o.status === 'processing').length}
        </p>
      </div>
      <div class="bg-green-50 rounded-lg p-4 border border-green-200">
        <p class="text-green-800 text-sm font-medium">Completed</p>
        <p class="text-2xl font-bold text-green-900 mt-1">
          {daftarPesanan.filter(o => o.status === 'completed').length}
        </p>
      </div>
      <div class="bg-red-50 rounded-lg p-4 border border-red-200">
        <p class="text-red-800 text-sm font-medium">Cancelled</p>
        <p class="text-2xl font-bold text-red-900 mt-1">
          {daftarPesanan.filter(o => o.status === 'cancelled').length}
        </p>
      </div>
    </div>
  </div>

  <!-- Order Details Modal -->
  {#if tampilkanModalPesanan && pesananDipilih}
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <!-- Modal Header -->
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-gray-900">Detail Pesanan {pesananDipilih.id}</h2>
            <button on:click={tutupModal} class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <X size={24} />
            </button>
          </div>

          <!-- Order Info -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div class="bg-gray-50 rounded-lg p-4">
              <h3 class="font-semibold text-gray-900 mb-3">Informasi Pesanan</h3>
              <div class="space-y-2 text-sm">
                <p><span class="font-medium">ID:</span> {pesananDipilih.id}</p>
                <p><span class="font-medium">Tanggal:</span> {format(pesananDipilih.date, 'dd MMMM yyyy')}</p>
                <p><span class="font-medium">Status:</span> 
                  <span class="px-2 py-1 text-sm rounded-full {getWarnaStatus(pesananDipilih.status)} capitalize ml-1">
                    {pesananDipilih.status}
                  </span>
                </p>
                <p><span class="font-medium">Metode Pembayaran:</span> {pesananDipilih.paymentMethod}</p>
              </div>
            </div>

            <div class="bg-gray-50 rounded-lg p-4">
              <h3 class="font-semibold text-gray-900 mb-3">Informasi Pelanggan</h3>
              <div class="space-y-2 text-sm">
                <p><span class="font-medium">Nama:</span> {pesananDipilih.customer}</p>
                <p><span class="font-medium">Email:</span> {pesananDipilih.email}</p>
                <p><span class="font-medium">Telepon:</span> {pesananDipilih.phone}</p>
                <p><span class="font-medium">Alamat:</span> {pesananDipilih.address}</p>
              </div>
            </div>
          </div>

          <!-- Order Items -->
          <div class="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
            <div class="px-4 py-3 bg-gray-50 border-b border-gray-200">
              <h3 class="font-semibold text-gray-900">Detail Produk</h3>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produk</th>
                    <th class="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Qty</th>
                    <th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Harga</th>
                    <th class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Total</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                  {#each pesananDipilih.items as item}
                    <tr>
                      <td class="px-4 py-3">
                        <div class="font-medium text-gray-900">{item.name}</div>
                      </td>
                      <td class="px-4 py-3 text-center text-gray-600">{item.quantity}</td>
                      <td class="px-4 py-3 text-right text-gray-900">{formatHarga(item.price)}</td>
                      <td class="px-4 py-3 text-right font-medium text-gray-900">
                        {formatHarga(item.price * item.quantity)}
                      </td>
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Payment Summary -->
          <div class="bg-gray-50 rounded-lg p-4">
            <h3 class="font-semibold text-gray-900 mb-3">Ringkasan Pembayaran</h3>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatHarga(pesananDipilih.total - pesananDipilih.shippingFee)}</span>
              </div>
              <div class="flex justify-between">
                <span>Ongkos Kirim:</span>
                <span>{formatHarga(pesananDipilih.shippingFee)}</span>
              </div>
              <div class="flex justify-between font-bold text-lg border-t border-gray-300 pt-2">
                <span>Total:</span>
                <span>{formatHarga(pesananDipilih.total)}</span>
              </div>
            </div>
          </div>

          <!-- Modal Actions -->
          <div class="flex justify-end space-x-3 mt-6">
            <button 
              on:click={() => cetakPesanan(pesananDipilih)}
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors"
            >
              <Printer size={18} />
              <span>Cetak Invoice</span>
            </button>
            <button 
              on:click={tutupModal}
              class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  {/if}
</AdminLayout>