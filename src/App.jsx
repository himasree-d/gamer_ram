import { useState }    from "react";
import { useCart }     from "./hooks/useCart";
import { useWishlist } from "./hooks/useWishlist";
import { useFilters }  from "./hooks/useFilters";

import Navbar       from "./components/Navbar";
import Hero         from "./components/Hero";
import FilterPanel  from "./components/FilterPanel";
import ProductGrid  from "./components/ProductGrid";
import CartDrawer   from "./components/CartDrawer";
import Footer       from "./components/Footer";
import ProductModal from "./components/ProductModal";

export default function App() {
  const { cart, cartOpen, setCartOpen, addToCart, removeFromCart, cartCount } = useCart();
  const { wishlist, showWishlist, setShowWishlist, toggleWishlist }           = useWishlist();
  const {
    search, setSearch,
    sort,   setSort,
    filters, setFilters,
    displayed, activeFilters, clearAll,
  } = useFilters(wishlist, showWishlist);

  // Modal state
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #F8FAFC; min-height: 100vh; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 99px; }
        input, select, button { outline: none; }
        select { -webkit-appearance: none; appearance: none; }
      `}</style>

      <Navbar
        search={search}
        setSearch={setSearch}
        wishlist={wishlist}
        showWishlist={showWishlist}
        setShowWishlist={setShowWishlist}
        cartCount={cartCount}
        setCartOpen={setCartOpen}
      />

      <Hero filters={filters} setFilters={setFilters} />

      <div
        style={{
          display: "flex",
          gap: 24,
          padding: "28px 36px 60px",
          maxWidth: 1440,
          margin: "0 auto",
        }}
      >
        <FilterPanel filters={filters} setFilters={setFilters} onClear={clearAll} />

        <ProductGrid
          displayed={displayed}
          wishlist={wishlist}
          onWishlist={toggleWishlist}
          onAddToCart={addToCart}
          onOpen={setSelectedProduct}
          showWishlist={showWishlist}
          activeFilters={activeFilters}
          sort={sort}
          setSort={setSort}
          onClearAll={clearAll}
        />
      </div>

      <Footer />

      <CartDrawer
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
      />

      <ProductModal
        product={selectedProduct}
        wishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onWishlist={toggleWishlist}
        onAddToCart={addToCart}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
