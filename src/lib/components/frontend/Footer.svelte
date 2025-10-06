<script>
  import { link } from 'svelte-spa-router';
  import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-svelte';
</script>

<footer class="bg-gray-900 text-gray-300">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
      <!-- Company Info -->
      <div>
        <h3 class="text-white text-xl font-bold mb-4">MyStore</h3>
        <p class="text-sm mb-4">
          Platform e-commerce terpercaya dengan produk berkualitas dan harga terjangkau.
        </p>
        <div class="flex space-x-4">
          <a href="#" class="hover:text-blue-400 transition-colors">
            <Facebook size={20} />
          </a>
          <a href="#" class="hover:text-blue-400 transition-colors">
            <Instagram size={20} />
          </a>
          <a href="#" class="hover:text-blue-400 transition-colors">
            <Twitter size={20} />
          </a>
        </div>
      </div>

      <!-- Quick Links -->
      <div>
        <h4 class="text-white font-semibold mb-4">Quick Links</h4>
        <ul class="space-y-2 text-sm">
          <li><a href="/" use:link class="hover:text-blue-400 transition-colors">Home</a></li>
          <li><a href="/shop" use:link class="hover:text-blue-400 transition-colors">Shop</a></li>
          <li><a href="/about" use:link class="hover:text-blue-400 transition-colors">Tentang Kami</a></li>
          <li><a href="/contact" use:link class="hover:text-blue-400 transition-colors">Kontak</a></li>
          <li><a href="/admin" use:link class="text-blue-400 hover:text-blue-300 transition-colors font-medium">🔐 Admin Panel</a></li>
        </ul>
      </div>

      <!-- Customer Service -->
      <div>
        <h4 class="text-white font-semibold mb-4">Customer Service</h4>
        <ul class="space-y-2 text-sm">
          <li><a href="/help" use:link class="hover:text-blue-400 transition-colors">Pusat Bantuan</a></li>
          <li><a href="/shipping" use:link class="hover:text-blue-400 transition-colors">Pengiriman</a></li>
          <li><a href="/returns" use:link class="hover:text-blue-400 transition-colors">Pengembalian</a></li>
          <li><a href="/faq" use:link class="hover:text-blue-400 transition-colors">FAQ</a></li>
        </ul>
      </div>

      <!-- Contact Info -->
      <div>
        <h4 class="text-white font-semibold mb-4">Hubungi Kami</h4>
        <ul class="space-y-3 text-sm">
          <li class="flex items-start space-x-2">
            <MapPin size={16} class="mt-1 flex-shrink-0" />
            <span>Jl. Contoh No. 123, Jakarta, Indonesia</span>
          </li>
          <li class="flex items-center space-x-2">
            <Phone size={16} />
            <span>+62 812-3456-7890</span>
          </li>
          <li class="flex items-center space-x-2">
            <Mail size={16} />
            <span>support@mystore.com</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
      <p>&copy; 2025 MyStore. All rights reserved.</p>
    </div>
  </div>
</footer>