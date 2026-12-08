import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCatalog } from './components/ProductCatalog';
import { CustomCakeBuilder } from './components/CustomCakeBuilder';
import { ClientDiaries } from './components/ClientDiaries';
import { CartDrawer } from './components/CartDrawer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PRODUCTS } from './data/bakeryData';
import { CartItem, CategoryId, Product } from './types/bakery';

const INITIAL_CART: CartItem[] = [
  {
    product: PRODUCTS[0],
    quantity: 1,
    selectedFlavor: PRODUCTS[0].flavors[0],
  },
  {
    product: PRODUCTS[4],
    quantity: 1,
    selectedFlavor: PRODUCTS[4].flavors[0],
  },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [customEventSeed, setCustomEventSeed] = useState<string | undefined>(undefined);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setInspectedProduct(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAddToCart = (product: Product, flavor?: string) => {
    const chosenFlavor = flavor || product.flavors[0];
    setCartItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id && item.selectedFlavor === chosenFlavor
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedFlavor === chosenFlavor
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1, selectedFlavor: chosenFlavor }];
    });

    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  const handleUpdateQty = (productId: string, flavor: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.selectedFlavor === flavor
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, flavor: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.selectedFlavor === flavor)
      )
    );
  };

  const scrollToBuilder = (eventName?: string) => {
    if (eventName) {
      setCustomEventSeed(eventName);
    }
    document.getElementById('custom-builder')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1E1A]">
      <Navbar
        cartCount={totalCartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={setActiveCategory}
        onOpenCustomBuilder={() => scrollToBuilder()}
      />

      <main>
        <HeroSection
          onExploreMenu={() =>
            document
              .getElementById('menu-catalog')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
        />

        <ProductCatalog
          products={PRODUCTS}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          justAddedId={justAddedId}
          onSelectCategory={setActiveCategory}
          onClearSearch={() => setSearchQuery('')}
          onAddToCart={handleAddToCart}
          onInquireProduct={() => scrollToBuilder('Nikkah / Wedding')}
          onInspectProduct={(product) => setInspectedProduct(product)}
        />

        <CustomCakeBuilder
          key={customEventSeed || 'default'}
          preselectedEvent={customEventSeed}
        />
      </main>

      <ClientDiaries />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
      />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
        onCustomize={() => scrollToBuilder('Nikkah / Wedding')}
      />
    </div>
  );
}
