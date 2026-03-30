import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/sonner";
import {
  ChevronDown,
  Facebook,
  Instagram,
  Search,
  Send,
  ShoppingCart,
  Twitter,
  User,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { CartDrawer } from "./components/CartDrawer";
import { ProductCard, type ProductCardData } from "./components/ProductCard";
import {
  useAddToCart,
  useClearCart,
  useGetCart,
  useGetProducts,
  useRemoveFromCart,
} from "./hooks/useQueries";

// ─── Static seed products (shown immediately, replaced by backend data) ────────
const SEED_PRODUCTS: ProductCardData[] = [
  {
    id: BigInt(1),
    name: "AeroStride Pro Running Shoes",
    description: "Lightweight performance running shoes with responsive foam.",
    category: "Running",
    price: BigInt(12999),
    image: "https://picsum.photos/seed/runshoe1/400/400",
    rating: 4.8,
    index: 1,
  },
  {
    id: BigInt(2),
    name: "Pro-Grip Basketball",
    description: "Official size indoor/outdoor basketball with superior grip.",
    category: "Basketball",
    price: BigInt(4999),
    image: "https://picsum.photos/seed/bball2/400/400",
    rating: 4.7,
    index: 2,
  },
  {
    id: BigInt(3),
    name: "EliteForce Training Jersey",
    description: "Moisture-wicking performance jersey for intense training.",
    category: "Apparel",
    price: BigInt(3499),
    image: "https://picsum.photos/seed/jersey3/400/400",
    rating: 4.5,
    index: 3,
  },
  {
    id: BigInt(4),
    name: "SpeedFlex Tennis Racket",
    description: "Carbon fiber frame for power and precision on the court.",
    category: "Equipment",
    price: BigInt(8999),
    image: "https://picsum.photos/seed/tennis4/400/400",
    rating: 4.6,
    index: 4,
  },
  {
    id: BigInt(5),
    name: "Thermal Compression Tights",
    description: "Four-way stretch compression for cold-weather performance.",
    category: "Apparel",
    price: BigInt(5499),
    image: "https://picsum.photos/seed/tights5/400/400",
    rating: 4.4,
    index: 5,
  },
  {
    id: BigInt(6),
    name: "Adjustable Weight Dumbbell Set",
    description: "Space-saving 5-50 lbs adjustable dumbbells for home gym.",
    category: "Equipment",
    price: BigInt(18999),
    image: "https://picsum.photos/seed/dumbbell6/400/400",
    rating: 4.9,
    index: 6,
  },
  {
    id: BigInt(7),
    name: "CloudRun Foam Sneakers",
    description: "Ultra-lightweight sneakers for everyday comfort and speed.",
    category: "Running",
    price: BigInt(9999),
    image: "https://picsum.photos/seed/sneaker7/400/400",
    rating: 4.7,
    index: 1,
  },
  {
    id: BigInt(8),
    name: "Pro Football Cleats",
    description: "High-ankle support cleats with multi-stud configuration.",
    category: "Football",
    price: BigInt(11499),
    image: "https://picsum.photos/seed/cleats8/400/400",
    rating: 4.5,
    index: 2,
  },
  {
    id: BigInt(9),
    name: "Performance Sport Hoodie",
    description: "Fleece-lined hoodie with kangaroo pocket for post-workout.",
    category: "Apparel",
    price: BigInt(6499),
    image: "https://picsum.photos/seed/hoodie9/400/400",
    rating: 4.6,
    index: 3,
  },
  {
    id: BigInt(10),
    name: "Heavy-Duty Resistance Bands Set",
    description: "Set of 5 resistance bands for strength training and rehab.",
    category: "Equipment",
    price: BigInt(2999),
    image: "https://picsum.photos/seed/bands10/400/400",
    rating: 4.8,
    index: 4,
  },
];

const CATEGORIES = [
  "All",
  "Running",
  "Basketball",
  "Football",
  "Apparel",
  "Equipment",
];

function getSessionId(): string {
  let sid = localStorage.getItem("bimas_session_id");
  if (!sid) {
    sid = `session_${Math.random().toString(36).slice(2)}_${Date.now()}`;
    localStorage.setItem("bimas_session_id", sid);
  }
  return sid;
}

// ─── PromoBar ─────────────────────────────────────────────────────────────────
function PromoBar() {
  return (
    <div className="bg-orange text-white text-center text-xs py-2 px-4 tracking-widest uppercase font-semibold">
      🚚 Free Shipping on Orders Over $75 · Use Code{" "}
      <span className="font-extrabold">BIMAS10</span> for 10% Off
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

const NAV_LINKS = [
  "Home",
  "Shop",
  "Apparel",
  "Equipment",
  "New Arrivals",
  "Sale",
  "Blog",
];

function Navbar({ cartCount, onCartClick }: NavbarProps) {
  const [activeLink, setActiveLink] = useState("Home");

  return (
    <header
      className="bg-navy sticky top-0 z-50 shadow-md"
      data-ocid="nav.panel"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="leading-none">
              <div className="text-white text-2xl font-extrabold tracking-tighter uppercase">
                BIMAS
              </div>
              <div className="text-orange text-[9px] font-bold tracking-[0.3em] uppercase -mt-0.5">
                SPORT SHOP
              </div>
            </div>
          </div>

          {/* Nav links */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => setActiveLink(link)}
                className={`text-xs font-semibold uppercase tracking-widest transition-colors flex items-center gap-0.5 ${
                  activeLink === link
                    ? "text-orange border-b-2 border-orange pb-0.5"
                    : "text-white/80 hover:text-white"
                }`}
                data-ocid={`nav.${link.toLowerCase().replace(" ", "_")}.link`}
              >
                {link}
                {link === "Shop" && <ChevronDown className="w-3 h-3" />}
              </button>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="text-white/80 hover:text-white transition-colors p-1"
              aria-label="Search"
              data-ocid="nav.search_input"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="text-white/80 hover:text-white transition-colors p-1"
              aria-label="Account"
              data-ocid="nav.link"
            >
              <User className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onCartClick}
              className="relative text-white/80 hover:text-white transition-colors p-1"
              aria-label="Cart"
              data-ocid="nav.cart.button"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      className="relative h-[520px] md:h-[600px] overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Split images */}
      <div className="absolute inset-0 flex">
        <div className="w-1/2 overflow-hidden">
          <img
            src="/assets/generated/hero-runner.dim_800x600.jpg"
            alt="Runner outdoors"
            className="w-full h-full object-cover scale-105"
          />
        </div>
        <div className="w-1/2 overflow-hidden">
          <img
            src="/assets/generated/hero-basketball.dim_800x600.jpg"
            alt="Basketball player"
            className="w-full h-full object-cover scale-105"
          />
        </div>
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-navy/60" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <motion.p
          className="text-orange text-xs font-bold uppercase tracking-[0.3em] mb-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          New Season Collection
        </motion.p>
        <motion.h1
          className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase leading-none tracking-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          GEAR UP.
          <br />
          <span className="text-orange">PLAY HARD.</span>
        </motion.h1>
        <motion.p
          className="text-white/80 text-sm md:text-base max-w-md mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          Premium sports equipment &amp; apparel for every athlete. Performance
          starts here.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="flex gap-4 flex-wrap justify-center"
        >
          <button
            type="button"
            className="bg-orange text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-orange/90 transition-colors rounded"
            data-ocid="hero.primary_button"
          >
            Shop All Gear
          </button>
          <button
            type="button"
            className="border-2 border-white text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-colors rounded"
            data-ocid="hero.secondary_button"
          >
            View New Arrivals
          </button>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Section Title ────────────────────────────────────────────────────────────
function SectionTitle({
  title,
  subtitle,
}: { title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-wider text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-sm mt-2">{subtitle}</p>
      )}
      <div className="flex items-center justify-center gap-2 mt-3">
        <div className="h-px w-16 bg-border" />
        <div className="w-2 h-2 rounded-full bg-orange" />
        <div className="h-px w-16 bg-border" />
      </div>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <div className="text-2xl font-extrabold tracking-tighter uppercase">
                BIMAS
              </div>
              <div className="text-orange text-[9px] font-bold tracking-[0.3em] uppercase">
                SPORT SHOP
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Your ultimate destination for premium sports gear and athletic
              apparel.
            </p>
            <ul className="space-y-2 text-sm text-white/70">
              {["About Us", "Contact", "FAQ", "Shipping Policy"].map((link) => (
                <li key={link}>
                  <button
                    type="button"
                    className="hover:text-orange transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 text-white/50">
              Shop By Category
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    className="hover:text-orange transition-colors"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 text-white/50">
              Follow Us
            </h4>
            <div className="flex gap-3 flex-wrap">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Youtube, label: "YouTube" },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-orange transition-colors flex items-center justify-center"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
            <p className="text-white/50 text-xs mt-4 leading-relaxed">
              Tag us with{" "}
              <span className="text-orange font-semibold">#BimasSport</span> on
              social media!
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4 text-white/50">
              Newsletter
            </h4>
            <p className="text-white/60 text-sm mb-4 leading-relaxed">
              Get exclusive deals and the latest arrivals in your inbox.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("You're subscribed!");
                setEmail("");
              }}
              className="flex gap-2"
              data-ocid="newsletter.panel"
            >
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm h-10 rounded"
                data-ocid="newsletter.input"
              />
              <button
                type="submit"
                className="bg-orange hover:bg-orange/90 transition-colors px-4 rounded flex-shrink-0"
                aria-label="Subscribe"
                data-ocid="newsletter.submit_button"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <Separator className="bg-white/10" />

      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
        <p>© {year} Bimas Sport Shop. All rights reserved.</p>
        <p>
          Built with ♥ using{" "}
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white/70 transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const sessionId = getSessionId();
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [addingId, setAddingId] = useState<bigint | null>(null);

  const { data: backendProducts } = useGetProducts();
  const { data: cartItems = [] } = useGetCart(sessionId);
  const addToCart = useAddToCart(sessionId);
  const removeFromCart = useRemoveFromCart(sessionId);
  const clearCart = useClearCart(sessionId);

  // Merge backend products with seed data
  const allProducts: ProductCardData[] = (() => {
    if (backendProducts && backendProducts.length > 0) {
      return backendProducts.map((p, i) => ({
        ...p,
        image: SEED_PRODUCTS[i % SEED_PRODUCTS.length]?.image,
        rating: 4.3 + (i % 7) * 0.1,
        index: (i % 6) + 1,
      }));
    }
    return SEED_PRODUCTS;
  })();

  const filteredProducts =
    activeCategory === "All"
      ? allProducts
      : allProducts.filter(
          (p) => p.category.toLowerCase() === activeCategory.toLowerCase(),
        );

  const trendingProducts = allProducts.slice(0, 6);
  const apparelProducts = allProducts
    .filter((p) => p.category.toLowerCase() === "apparel")
    .slice(0, 2);
  const equipmentProducts = allProducts
    .filter((p) => p.category.toLowerCase() === "equipment")
    .slice(0, 2);

  const handleAddToCart = async (productId: bigint) => {
    setAddingId(productId);
    try {
      await addToCart.mutateAsync(productId);
      toast.success("Added to cart!");
    } catch {
      toast.error("Failed to add to cart");
    } finally {
      setAddingId(null);
    }
  };

  const handleRemoveFromCart = async (productId: bigint) => {
    try {
      await removeFromCart.mutateAsync(productId);
      toast.success("Item removed");
    } catch {
      toast.error("Failed to remove item");
    }
  };

  const handleClearCart = async () => {
    try {
      await clearCart.mutateAsync();
      toast.success("Cart cleared");
    } catch {
      toast.error("Failed to clear cart");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Toaster />
      <PromoBar />
      <Navbar
        cartCount={cartItems.length}
        onCartClick={() => setCartOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        isClearing={clearCart.isPending}
      />

      <main className="flex-1">
        {/* Hero */}
        <Hero />

        {/* Trending Now */}
        <section className="py-16 px-4 max-w-7xl mx-auto">
          <SectionTitle
            title="Trending Now"
            subtitle="Our most popular picks this season"
          />

          {/* Category filter buttons */}
          <div className="flex justify-center mb-8" data-ocid="products.tab">
            <div className="flex flex-wrap gap-2 justify-center">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 text-xs font-bold uppercase tracking-widest rounded transition-colors border ${
                    activeCategory === cat
                      ? "bg-navy text-white border-navy"
                      : "bg-white text-foreground border-border hover:border-navy hover:text-navy"
                  }`}
                  data-ocid={`products.${cat.toLowerCase()}.tab`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
            >
              {(activeCategory === "All"
                ? trendingProducts
                : filteredProducts.slice(0, 6)
              ).map((product, i) => (
                <motion.div
                  key={String(product.id)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <ProductCard
                    product={product}
                    onAddToCart={handleAddToCart}
                    isAdding={addingId === product.id}
                    ocid={`products.item.${i + 1}`}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <div
              className="text-center py-20 text-muted-foreground"
              data-ocid="products.empty_state"
            >
              <p className="text-lg font-semibold">
                No products in this category
              </p>
              <p className="text-sm mt-1">Check back soon for new arrivals!</p>
            </div>
          )}
        </section>

        {/* Bestsellers / Featured */}
        <section className="py-16 bg-card">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Bestsellers in Apparel */}
              <div>
                <SectionTitle title="Bestsellers in Apparel" />
                <div className="grid grid-cols-2 gap-4">
                  {(apparelProducts.length > 0
                    ? apparelProducts
                    : allProducts.filter((_, i) => i % 2 === 0).slice(0, 2)
                  ).map((product, i) => (
                    <ProductCard
                      key={String(product.id)}
                      product={{ ...product, index: i + 1 }}
                      onAddToCart={handleAddToCart}
                      isAdding={addingId === product.id}
                      ocid={`apparel.item.${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Featured Equipment */}
              <div>
                <SectionTitle title="Featured Equipment" />
                <div className="grid grid-cols-2 gap-4">
                  {(equipmentProducts.length > 0
                    ? equipmentProducts
                    : allProducts.filter((_, i) => i % 2 === 1).slice(0, 2)
                  ).map((product, i) => (
                    <ProductCard
                      key={String(product.id)}
                      product={{ ...product, index: i + 1 }}
                      onAddToCart={handleAddToCart}
                      isAdding={addingId === product.id}
                      ocid={`equipment.item.${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Banner CTA */}
        <section className="bg-navy py-16 text-center">
          <div className="max-w-2xl mx-auto px-6">
            <motion.h2
              className="text-white text-3xl md:text-4xl font-extrabold uppercase tracking-wide mb-4"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Ready to Level Up Your Game?
            </motion.h2>
            <p className="text-white/70 mb-8">
              Join over 50,000 athletes who trust Bimas Sport Shop for their
              gear.
            </p>
            <button
              type="button"
              className="bg-orange text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-orange/90 transition-colors rounded"
              data-ocid="cta.primary_button"
            >
              Explore All Products
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
