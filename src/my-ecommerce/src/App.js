import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';

function App() {
  return (
    <div>
      <Header />
      <main>
        <Home />
        <Products />
        <Cart />
      </main>
      <Footer />
    </div>
  );
}

export default App;