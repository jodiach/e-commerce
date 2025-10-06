<script>
  import Router from 'svelte-spa-router';
  
  // Frontend Routes
  import Home from './routes/frontend/Home.svelte';
  import Shop from './routes/frontend/Shop.svelte';
  import Cart from './routes/frontend/Cart.svelte';
  import Deals from './routes/frontend/Deals.svelte';
  import Login from './routes/frontend/LoginNew.svelte';
  import Register from './routes/frontend/Register.svelte';
  import ProductPage from './routes/frontend/ProductPage.svelte';
  import Checkout from './routes/frontend/Checkout.svelte';
  import OrderConfirmation from './routes/frontend/OrderConfirmation.svelte';

  // Admin Routes
  import AdminDashboard from './routes/admin/AdminDashboard.svelte';
  import Products from './routes/admin/Products.svelte';
  import Orders from './routes/admin/Orders.svelte';
  import Customers from './routes/admin/Customers.svelte';
  import Settings from './routes/admin/Settings.svelte';

  import { auth } from './lib/stores/auth';
  import { onMount } from 'svelte';

  onMount(() => {
    auth.checkAuth();
  });

  const routes = {
    '/': Home,
    '/shop': Shop,
    '/cart': Cart,
    '/deals': Deals,
    '/login': Login,
    '/register': Register,
    '/product/:id': ProductPage,
    '/checkout': Checkout,
    '/order-confirmation': OrderConfirmation,
    '/admin': AdminDashboard,
    '/admin/products': Products,
    '/admin/orders': Orders,
    '/admin/customers': Customers,
    '/admin/settings': Settings
  };
</script>

<Router {routes} />