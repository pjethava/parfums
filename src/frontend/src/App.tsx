import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { useActor } from "@/hooks/useActor";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  LogOut,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ─────────────────────────────────────────────────────────────────────────────
// STATIC PERFUMES — to swap product images, update the `image` field for each
// entry and add the new image file to /public/assets/generated/.
// The IMAGE_MAP below controls name → image path mapping for backend data too.
// ─────────────────────────────────────────────────────────────────────────────

const HERO_BOTTLE_IMAGES = [
  "/assets/uploads/IMG-20260310-WA0015-1.jpg",
  "/assets/uploads/IMG-20260310-WA0020-2.jpg",
  "/assets/uploads/IMG-20260310-WA0019-4.jpg",
  "/assets/uploads/IMG-20260310-WA0018-9.jpg",
  "/assets/uploads/IMG-20260310-WA0017-10.jpg",
  "/assets/generated/one-million-premium-v2.dim_600x900.jpg",
];

const HERO_BOTTLE_POSITIONS = [
  {
    top: "8%",
    left: "3%",
    rotate: "-18deg",
    opacity: 0.18,
    width: "80px",
    delay: 0.2,
  },
  {
    top: "55%",
    left: "1%",
    rotate: "12deg",
    opacity: 0.15,
    width: "70px",
    delay: 0.5,
  },
  {
    top: "78%",
    left: "12%",
    rotate: "-8deg",
    opacity: 0.2,
    width: "90px",
    delay: 0.3,
  },
  {
    top: "5%",
    right: "4%",
    rotate: "20deg",
    opacity: 0.17,
    width: "85px",
    delay: 0.4,
  },
  {
    top: "60%",
    right: "2%",
    rotate: "-14deg",
    opacity: 0.19,
    width: "75px",
    delay: 0.6,
  },
  {
    top: "82%",
    right: "10%",
    rotate: "9deg",
    opacity: 0.16,
    width: "88px",
    delay: 0.35,
  },
];

const STATIC_PERFUMES = [
  {
    id: 1n,
    name: "Bogary Sliver",
    tagline: "Dark. Magnetic. Unforgettable.",
    description:
      "An ode to the night — smoky vetiver and black pepper ignite atop a rich labdanum and musk base. For those who command attention without a word.",
    priceCents: 28500n,
    image: "/assets/uploads/IMG-20260310-WA0015-1.jpg",
    topNotes: ["Black Pepper", "Bergamot"],
    heartNotes: ["Vetiver", "Iris"],
    baseNotes: ["Labdanum", "Musk", "Amber"],
    volumeMilliLiters: 50n,
  },
  {
    id: 2n,
    name: "Gucci Bloom",
    tagline: "A timeless bloom of rare petals.",
    description:
      "The quintessential floral — Bulgarian rose absolute at its heart, lifted by lychee and lemon, grounded in soft patchouli. Romantic without restraint.",
    priceCents: 24500n,
    image: "/assets/uploads/IMG-20260310-WA0020-2.jpg",
    topNotes: ["Lychee", "Lemon"],
    heartNotes: ["Rose Absolute", "Peony"],
    baseNotes: ["Patchouli", "White Musk"],
    volumeMilliLiters: 50n,
  },
  {
    id: 3n,
    name: "Gucci Flora",
    tagline: "The crown jewel of the Orient.",
    description:
      "Agarwood at its most opulent — rich, resinous and deeply complex. Saffron and rose weave through a bold oud heart, leaving a lasting legacy of luxury.",
    priceCents: 32000n,
    image: "/assets/uploads/IMG-20260310-WA0019-4.jpg",
    topNotes: ["Saffron", "Cardamom"],
    heartNotes: ["Oud Wood", "Rose"],
    baseNotes: ["Sandalwood", "Amber", "Benzoin"],
    volumeMilliLiters: 50n,
  },
  {
    id: 4n,
    name: "Black Opium",
    tagline: "Pure. Radiant. Effortlessly chic.",
    description:
      "A luminous white floral, clean as morning light. Muguet and jasmine float over a whisper of white musks — the scent of Parisian elegance distilled.",
    priceCents: 21000n,
    image: "/assets/uploads/IMG-20260310-WA0018-9.jpg",
    topNotes: ["Aldehydes", "Grapefruit"],
    heartNotes: ["Muguet", "Jasmine"],
    baseNotes: ["White Musk", "Cedarwood"],
    volumeMilliLiters: 50n,
  },
  {
    id: 5n,
    name: "Baccarat Rouge",
    tagline: "Warm depths wrapped in silk.",
    description:
      "Silky Mysore sandalwood draped in warm spices and a touch of vanilla cream. An embrace that lingers — the very definition of skin-soft luxury.",
    priceCents: 26500n,
    image: "/assets/uploads/IMG-20260310-WA0017-10.jpg",
    topNotes: ["Cardamom", "Pink Pepper"],
    heartNotes: ["Sandalwood", "Rose Wood"],
    baseNotes: ["Vanilla", "Tonka Bean", "Amber"],
    volumeMilliLiters: 50n,
  },
  {
    id: 6n,
    name: "One Million",
    tagline: "A vibrant burst of Mediterranean sun.",
    description:
      "Sicilian bergamot, Calabrian lemon and mandarin dance with neroli blossom — an electric, sun-drenched opening that evolves to a warm vetiver finale.",
    priceCents: 19500n,
    image: "/assets/generated/one-million-premium-v2.dim_600x900.jpg",
    topNotes: ["Bergamot", "Sicilian Lemon"],
    heartNotes: ["Neroli", "Mandarin"],
    baseNotes: ["Vetiver", "White Musk"],
    volumeMilliLiters: 50n,
  },
];
const IMAGE_MAP: Record<string, string> = {
  "Bogary Sliver": "/assets/uploads/IMG-20260310-WA0015-1.jpg",
  "Gucci Bloom": "/assets/uploads/IMG-20260310-WA0020-2.jpg",
  "Gucci Flora": "/assets/uploads/IMG-20260310-WA0019-4.jpg",
  "Black Opium": "/assets/uploads/IMG-20260310-WA0018-9.jpg",
  "Baccarat Rouge": "/assets/uploads/IMG-20260310-WA0017-10.jpg",
  "One Million": "/assets/generated/one-million-premium-v2.dim_600x900.jpg",
};

const SESSION_ID = `lumiere-session-${Math.random().toString(36).slice(2)}`;

const DEMO_CART_ITEMS = [
  { name: "Bogary Sliver", quantity: 1, priceCents: 28500n },
  { name: "Gucci Flora", quantity: 1, priceCents: 32000n },
];

function formatPrice(cents: bigint) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function formatPriceNum(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function App() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // ── Login state ──
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ── Cart / Order state ──
  const [cartOpen, setCartOpen] = useState(false);
  const [orderConfirmOpen, setOrderConfirmOpen] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [orderItems, setOrderItems] = useState<typeof DEMO_CART_ITEMS>([]);
  const [orderTotal, setOrderTotal] = useState(0);

  const { data: backendPerfumes } = useQuery({
    queryKey: ["perfumes"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAllPerfumes();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: cart } = useQuery({
    queryKey: ["cart", SESSION_ID],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCart(SESSION_ID);
    },
    enabled: !!actor && !isFetching,
  });

  const addToCartMutation = useMutation({
    mutationFn: async (perfumeId: bigint) => {
      if (!actor) throw new Error("No actor");
      await actor.addToCart(SESSION_ID, perfumeId, 1n);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Added to your collection", {
        description: "Your fragrance awaits",
        style: {
          background: "oklch(0.98 0 0)",
          border: "1px solid oklch(0.78 0.12 85 / 0.4)",
          color: "oklch(0.1 0 0)",
        },
      });
    },
    onError: () => {
      toast.error("Unable to add to cart");
    },
  });

  const perfumes = backendPerfumes?.length
    ? backendPerfumes.map((p) => ({
        ...p,
        image: IMAGE_MAP[p.name] ?? STATIC_PERFUMES[0].image,
      }))
    : STATIC_PERFUMES;

  // Build cart display items — use backend cart or demo
  const cartItems = (() => {
    if (cart?.items?.length) {
      return cart.items.map((item) => {
        const perfume = perfumes.find((p) => p.id === item.perfumeId);
        return {
          name: perfume?.name ?? "Fragrance",
          quantity: Number(item.quantity),
          priceCents: perfume?.priceCents ?? 0n,
        };
      });
    }
    return DEMO_CART_ITEMS;
  })();

  const shipping = 1500; // $15.00
  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.priceCents) * item.quantity,
    0,
  );
  const total = subtotal + shipping;

  const cartCount =
    cart?.items.reduce((sum, item) => sum + Number(item.quantity), 0) ??
    cartItems.length;

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { threshold: 0.3 },
    );
    const sections = document.querySelectorAll("section[id]");
    for (const s of sections) {
      observer.observe(s);
    }
    return () => observer.disconnect();
  }, []);

  const handleLogin = () => {
    setLoginError("");
    if (
      loginEmail.trim() === "admin@monarchglobal.com" &&
      loginPassword === "monarch2024"
    ) {
      setIsLoggedIn(true);
      setLoginOpen(false);
      setLoginEmail("");
      setLoginPassword("");
      toast.success("Welcome back, Admin", {
        description: "Logged in successfully",
      });
    } else {
      setLoginError("Invalid credentials. Please try again.");
    }
  };

  const handlePlaceOrder = () => {
    const newOrderId = String(Math.floor(100000 + Math.random() * 900000));
    setOrderId(newOrderId);
    setOrderItems(cartItems);
    setOrderTotal(total);
    setCartOpen(false);
    setOrderConfirmOpen(true);
  };

  const navLinks = [
    { label: "Collection", id: "collection" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div className="grain-overlay min-h-screen bg-background text-foreground">
      <Toaster position="top-right" data-ocid="cart.toast" />

      {/* ── Login Dialog ── */}
      <Dialog open={loginOpen} onOpenChange={setLoginOpen}>
        <DialogContent
          data-ocid="login.dialog"
          className="bg-white border border-gold/30 max-w-md rounded-none shadow-2xl"
        >
          <DialogHeader className="pb-2">
            <div className="flex justify-center mb-4">
              <img
                src="/assets/uploads/1773137658867-2-6.png"
                alt="Monarch Global Ventures"
                className="h-24 w-auto object-contain"
              />
            </div>
            <DialogTitle className="text-center font-serif text-2xl font-light text-foreground tracking-wide">
              Sign In
            </DialogTitle>
            <p className="text-center text-xs text-muted-foreground tracking-widest uppercase mt-1">
              Monarch Global Ventures
            </p>
          </DialogHeader>

          <div className="flex flex-col gap-5 py-4">
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="login-email"
                className="text-xs tracking-widest uppercase text-muted-foreground"
              >
                Email Address
              </Label>
              <Input
                id="login-email"
                data-ocid="login.input"
                type="email"
                placeholder="admin@monarchglobal.com"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="rounded-none border-gold/30 focus:border-gold focus-visible:ring-gold/20 bg-white"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="login-password"
                className="text-xs tracking-widest uppercase text-muted-foreground"
              >
                Password
              </Label>
              <Input
                id="login-password"
                data-ocid="login.input"
                type="password"
                placeholder="••••••••"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="rounded-none border-gold/30 focus:border-gold focus-visible:ring-gold/20 bg-white"
              />
            </div>

            {loginError && (
              <p
                data-ocid="login.error_state"
                className="text-sm text-red-600 text-center font-light"
              >
                {loginError}
              </p>
            )}

            <Button
              data-ocid="login.submit_button"
              onClick={handleLogin}
              className="w-full bg-transparent border border-gold/60 text-amber-700 hover:bg-gold hover:text-white transition-all duration-300 tracking-[0.2em] uppercase text-sm py-5 rounded-none font-light mt-1"
            >
              Sign In
            </Button>

            <p className="text-center text-xs text-muted-foreground/60 font-light">
              Demo: admin@monarchglobal.com · monarch2024
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* ── Cart Sheet ── */}
      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent
          data-ocid="cart.sheet"
          side="right"
          className="bg-white border-l border-gold/20 w-full max-w-sm flex flex-col"
        >
          <SheetHeader className="pb-4">
            <SheetTitle className="font-serif text-2xl font-light text-foreground tracking-wide flex items-center gap-3">
              <Package className="w-5 h-5 text-gold" />
              Your Order
            </SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto pr-1">
            {cartItems.length === 0 ? (
              <div
                data-ocid="cart.empty_state"
                className="text-center py-12 text-muted-foreground font-light"
              >
                Your cart is empty
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {cartItems.map((item, idx) => (
                  <div
                    key={item.name}
                    data-ocid={`cart.item.${idx + 1}`}
                    className="flex items-center gap-4 py-4 border-b border-gold/10"
                  >
                    <img
                      src={IMAGE_MAP[item.name] ?? STATIC_PERFUMES[0].image}
                      alt={item.name}
                      className="w-14 h-16 object-contain"
                    />
                    <div className="flex-1">
                      <p className="font-serif text-sm font-light text-foreground">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm text-gold font-light">
                      {formatPrice(item.priceCents)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-gold/20 flex flex-col gap-3">
            <div className="flex justify-between text-sm font-light text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatPriceNum(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm font-light text-muted-foreground">
              <span>Shipping</span>
              <span>{formatPriceNum(shipping)}</span>
            </div>
            <Separator className="my-1 bg-gold/15" />
            <div className="flex justify-between text-base font-light text-foreground">
              <span className="font-serif tracking-wide">Total</span>
              <span className="text-gold font-serif">
                {formatPriceNum(total)}
              </span>
            </div>
            <Button
              data-ocid="cart.primary_button"
              onClick={handlePlaceOrder}
              className="w-full mt-2 bg-transparent border border-gold/60 text-amber-700 hover:bg-gold hover:text-white transition-all duration-300 tracking-[0.2em] uppercase text-xs py-5 rounded-none font-light"
            >
              Place Order
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* ── Order Confirmation AlertDialog ── */}
      <AlertDialog open={orderConfirmOpen} onOpenChange={setOrderConfirmOpen}>
        <AlertDialogContent
          data-ocid="order.dialog"
          className="bg-white border border-gold/30 max-w-md rounded-none shadow-2xl"
        >
          <AlertDialogHeader>
            <div className="flex justify-center mb-3">
              <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                <Package className="w-6 h-6 text-gold" />
              </div>
            </div>
            <AlertDialogTitle className="text-center font-serif text-2xl font-light text-foreground tracking-wide">
              Order Confirmed
            </AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="text-center space-y-4 pt-2">
                <p className="text-sm text-muted-foreground font-light">
                  Thank you for your order with Monarch Global Ventures.
                </p>
                <div className="bg-amber-50/60 border border-gold/20 p-4 text-left">
                  <p className="text-xs tracking-widest uppercase text-gold/70 mb-3">
                    Order #{orderId}
                  </p>
                  {orderItems.map((item) => (
                    <div
                      key={item.name}
                      className="flex justify-between text-sm font-light text-foreground py-1"
                    >
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span className="text-gold">
                        {formatPrice(item.priceCents)}
                      </span>
                    </div>
                  ))}
                  <Separator className="my-3 bg-gold/20" />
                  <div className="flex justify-between text-sm font-light">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-muted-foreground">
                      {formatPriceNum(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base mt-2">
                    <span className="font-serif text-foreground">Total</span>
                    <span className="font-serif text-gold">
                      {formatPriceNum(orderTotal)}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground font-light tracking-wide">
                  Your fragrance will be shipped within 3–5 business days.
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="pt-2">
            <AlertDialogAction
              data-ocid="order.confirm_button"
              onClick={() => setOrderConfirmOpen(false)}
              className="w-full bg-transparent border border-gold/60 text-amber-700 hover:bg-gold hover:text-white transition-all duration-300 tracking-[0.2em] uppercase text-xs py-5 rounded-none font-light"
            >
              Done
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-gold/20 bg-background/95 backdrop-blur-xl shadow-[0_2px_32px_rgba(0,0,0,0.08)]">
        <nav className="max-w-7xl mx-auto px-8 h-36 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="hover:opacity-80 transition-opacity flex items-center"
            aria-label="Monarch Global Ventures home"
          >
            <img
              src="/assets/uploads/1773137658867-2-6.png"
              alt="Monarch Global Ventures"
              className="h-36 w-auto object-contain"
            />
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                data-ocid="nav.link"
                onClick={() => scrollTo(link.id)}
                className={`text-base tracking-widest uppercase font-semibold transition-colors hover:text-gold ${
                  activeSection === link.id
                    ? "text-gold"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Cart icon */}
            <button
              type="button"
              data-ocid="nav.button"
              onClick={() => setCartOpen(true)}
              className="relative p-2 hover:text-gold transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-gold text-xs text-primary-foreground">
                  {cartCount}
                </Badge>
              )}
            </button>

            {/* Login / User area */}
            {isLoggedIn ? (
              <div className="hidden md:flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 border border-gold/30 bg-amber-50/50">
                  <User className="w-4 h-4 text-gold" />
                  <span className="text-xs tracking-widest uppercase text-amber-700 font-light">
                    Admin
                  </span>
                </div>
                <button
                  type="button"
                  data-ocid="nav.button"
                  onClick={() => {
                    setIsLoggedIn(false);
                    toast.success("Signed out successfully");
                  }}
                  className="p-2 hover:text-gold transition-colors"
                  aria-label="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Button
                data-ocid="login.button"
                variant="outline"
                size="sm"
                onClick={() => setLoginOpen(true)}
                className="hidden md:flex border-gold/40 text-amber-700 hover:bg-gold/10 hover:border-gold rounded-none tracking-widest uppercase text-xs font-light"
              >
                Sign In
              </Button>
            )}

            <button
              type="button"
              className="md:hidden p-2 hover:text-gold transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gold/20 bg-background/98 backdrop-blur-lg"
            >
              <div className="flex flex-col px-8 py-5 gap-4">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.id}
                    data-ocid="nav.link"
                    onClick={() => scrollTo(link.id)}
                    className="text-left text-base tracking-widest uppercase font-semibold text-muted-foreground hover:text-gold transition-colors py-2"
                  >
                    {link.label}
                  </button>
                ))}
                {!isLoggedIn ? (
                  <button
                    type="button"
                    data-ocid="login.button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setLoginOpen(true);
                    }}
                    className="text-left text-base tracking-widest uppercase font-semibold text-amber-700 hover:text-gold transition-colors py-2"
                  >
                    Sign In
                  </button>
                ) : (
                  <button
                    type="button"
                    data-ocid="nav.button"
                    onClick={() => {
                      setIsLoggedIn(false);
                      setMobileMenuOpen(false);
                    }}
                    className="text-left text-base tracking-widest uppercase font-semibold text-amber-700 hover:text-gold transition-colors py-2 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section
        id="hero"
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-bg-luxury.dim_1600x900.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/30 to-white/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/50 via-transparent to-white/50" />

        {HERO_BOTTLE_IMAGES.map((src, i) => {
          const pos = HERO_BOTTLE_POSITIONS[i];
          return (
            <motion.img
              key={src}
              src={src}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: pos.opacity, scale: 1 }}
              transition={{ duration: 1.2, delay: pos.delay, ease: "easeOut" }}
              style={{
                position: "absolute",
                width: pos.width,
                top: pos.top,
                left: "left" in pos ? pos.left : undefined,
                right: "right" in pos ? pos.right : undefined,
                transform: `rotate(${pos.rotate})`,
                pointerEvents: "none",
                userSelect: "none",
                filter: "drop-shadow(0 4px 12px rgba(180,140,60,0.15))",
              }}
            />
          );
        })}

        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
        >
          <span
            className="font-serif text-center leading-tight"
            style={{
              fontSize: "clamp(2.8rem, 7vw, 6.5rem)",
              fontFamily: "'Playfair Display', serif",
              color: "transparent",
              WebkitTextStroke: "1.5px oklch(0.65 0.12 78 / 0.28)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              opacity: 0.85,
              whiteSpace: "nowrap",
            }}
          >
            Monarch Global
            <br />
            Ventures
          </span>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-6"
          >
            <h2
              className="font-serif tracking-[0.22em] uppercase font-semibold"
              style={{
                fontSize: "clamp(1rem, 2.5vw, 2rem)",
                fontFamily: "'Playfair Display', serif",
                color: "oklch(0.15 0.05 75)",
                textShadow:
                  "0 2px 20px rgba(180,140,60,0.4), 0 1px 8px rgba(0,0,0,0.35)",
                letterSpacing: "0.25em",
              }}
            >
              Monarch Global Ventures
            </h2>
            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
              <span className="text-gold/70" style={{ fontSize: "8px" }}>
                ✦
              </span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="font-serif text-6xl md:text-8xl lg:text-9xl font-light text-foreground leading-[0.9] mb-6"
          >
            The Art
            <br />
            <em className="italic text-black">of Scent</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground font-light tracking-wide mb-10"
          >
            Crafted for those who leave an impression
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <Button
              data-ocid="hero.primary_button"
              onClick={() => scrollTo("collection")}
              className="bg-white border-2 border-white text-gray-900 hover:bg-gold hover:border-gold hover:text-white transition-all duration-500 tracking-[0.2em] uppercase text-sm px-10 py-6 rounded-none font-semibold"
            >
              Explore Collection
            </Button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 3,
            ease: "easeInOut",
          }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-gold/50" />
          <span className="text-xs tracking-widest uppercase text-gold/60">
            Scroll
          </span>
        </motion.div>
      </section>
      <section
        id="collection"
        className="relative py-28 px-6"
        data-ocid="collection.section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/collection-bg-marble.dim_1600x900.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-white/70" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <p className="text-sm font-medium tracking-[0.4em] uppercase text-gold/60 mb-4">
              The Lumière Atelier
            </p>
            <h2 className="font-serif text-6xl md:text-7xl font-semibold text-foreground">
              Our Collection
            </h2>
            <div className="w-16 h-px bg-gold/40 mx-auto mt-6" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {perfumes.map((perfume, idx) => (
              <motion.div
                key={String(perfume.id)}
                data-ocid={`collection.item.${idx + 1}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="perfume-card group bg-[#0f1923] border border-gold/30 overflow-hidden cursor-default shadow-lg"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-white flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50 to-gray-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img
                    src={perfume.image}
                    alt={perfume.name}
                    className="relative z-10 w-4/5 h-auto object-contain drop-shadow-[0_16px_48px_rgba(0,0,0,0.15)] transition-transform duration-700 group-hover:scale-105 group-hover:-translate-y-2"
                  />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center gap-0 z-10">
                    <div className="w-px h-3 bg-gradient-to-b from-gold/40 to-gold/70" />
                    <div className="brand-label flex flex-col items-center gap-0.5 px-3 py-1.5 bg-white/90 border border-gold/40 backdrop-blur-sm">
                      <div className="flex items-center gap-1.5 w-full">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/60" />
                        <span
                          className="text-gold/60"
                          style={{ fontSize: "6px" }}
                        >
                          ✦
                        </span>
                        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/60" />
                      </div>
                      <span
                        className="text-amber-700 tracking-[0.18em] uppercase font-light whitespace-nowrap"
                        style={{
                          fontSize: "8px",
                          fontFamily: "'Playfair Display', serif",
                        }}
                      >
                        Monarch Global Ventures
                      </span>
                      <span
                        className="text-amber-600/70 tracking-[0.12em] uppercase font-light whitespace-nowrap"
                        style={{ fontSize: "7px" }}
                      >
                        {perfume.name}
                      </span>
                      <div className="flex items-center gap-1.5 w-full">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/40" />
                        <span
                          className="text-gold/40"
                          style={{ fontSize: "5px" }}
                        >
                          ◆
                        </span>
                        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/40" />
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
                </div>

                <div className="p-6 bg-[#0f1923]">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-white mb-1">
                        {perfume.name}
                      </h3>
                      <p className="text-sm font-medium text-gold/70 tracking-wide italic">
                        {perfume.tagline}
                      </p>
                    </div>
                    <span className="font-serif text-xl text-gold font-semibold shrink-0 ml-4">
                      {formatPrice(perfume.priceCents)}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {[
                      ...(perfume.topNotes ?? []).slice(0, 2),
                      ...(perfume.heartNotes ?? []).slice(0, 1),
                    ].map((note) => (
                      <span
                        key={note}
                        className="text-xs px-2.5 py-1 border border-gold/30 text-gold/70 tracking-wide"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  <Button
                    data-ocid={`collection.button.${idx + 1}`}
                    onClick={() => {
                      if (actor) {
                        addToCartMutation.mutate(perfume.id);
                      } else {
                        toast.success("Added to your collection", {
                          description: "Your fragrance awaits",
                        });
                      }
                    }}
                    disabled={addToCartMutation.isPending}
                    className="w-full bg-transparent border border-gold/40 text-gold hover:bg-gold hover:text-primary-foreground transition-all duration-300 tracking-[0.15em] uppercase text-sm font-medium py-5 rounded-none"
                  >
                    Add to Collection
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="about"
        className="relative py-28 px-6 border-t border-border/30"
        data-ocid="about.section"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url('/assets/generated/about-bg-atelier.dim_1200x800.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-white/85" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="order-2 lg:order-1"
            >
              <p className="text-sm font-medium tracking-[0.4em] uppercase text-gold/60 mb-6">
                Maison Lumière
              </p>
              <h2 className="font-serif text-6xl md:text-7xl font-semibold text-foreground leading-tight mb-8">
                Our
                <br />
                <em className="italic text-gold">Philosophy</em>
              </h2>
              <div className="w-12 h-px bg-gold/40 mb-8" />
              <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
                Born in Paris, crafted for the world. Each Lumière fragrance is
                a carefully composed story — a blend of rare ingredients sourced
                from the world's most coveted regions. We believe a perfume is
                not merely a scent, but an invisible signature of who you are.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Every bottle is hand-filled and inspected to ensure perfection.
                From the first spritz to the final dry-down, we invite you to
                experience luxury in its most personal form.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="absolute -inset-4 border border-gold/10 -z-10" />
              <div className="absolute -inset-8 border border-gold/5 -z-10" />
              <img
                src="/assets/generated/about-atelier.dim_600x700.jpg"
                alt="Lumière Atelier"
                className="w-full object-cover aspect-[6/7]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>
      <section
        id="contact"
        className="relative py-28 px-6 border-t border-border/30"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/contact-bg-dark.dim_1600x600.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-8">
              <img
                src="/assets/uploads/1773137658867-2.png"
                alt="Monarch Global Ventures"
                className="h-32 w-auto object-contain mx-auto"
              />
            </div>
            <p className="text-sm font-medium tracking-[0.4em] uppercase text-gold mb-4">
              Get in Touch
            </p>
            <h2 className="font-serif text-6xl font-semibold text-white mb-6">
              Contact
            </h2>
            <div className="w-12 h-px bg-gold/60 mx-auto mb-8" />
            <p className="text-white/80 font-light mb-10 leading-relaxed text-lg">
              For bespoke consultations, wholesale enquiries, or to visit our
              Paris atelier, our team is at your service.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center gap-3 p-6 border border-white/20 hover:border-gold/50 transition-colors bg-white/10 backdrop-blur-sm">
                <MapPin className="w-5 h-5 text-gold" />
                <div>
                  <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-1">
                    Atelier
                  </p>
                  <p className="text-base text-white/80 font-light leading-relaxed">
                    Kolat Road, Sanand, Ahmedabad 382110, Gujarat
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 border border-white/20 hover:border-gold/50 transition-colors bg-white/10 backdrop-blur-sm">
                <Mail className="w-5 h-5 text-gold" />
                <div>
                  <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-1">
                    Email
                  </p>
                  <p className="text-base text-white/80 font-light">
                    venkateshjadhav73@gmail.com
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 border border-white/20 hover:border-gold/50 transition-colors bg-white/10 backdrop-blur-sm">
                <Phone className="w-5 h-5 text-gold" />
                <div>
                  <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-1">
                    Telephone
                  </p>
                  <p className="text-base text-white/80 font-light">
                    9146678141
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <footer className="border-t border-gold/30 bg-white pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
            <div>
              <img
                src="/assets/uploads/1773137658867-2-6.png"
                alt="Monarch Global Ventures"
                className="h-36 w-auto object-contain mb-4"
              />
              <p className="text-xs text-muted-foreground/70 tracking-widest uppercase mb-3">
                Parfums de Luxe
              </p>
              <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-xs">
                Crafting extraordinary fragrances since 1887. Each scent is a
                journey into the art of luxury perfumery.
              </p>
            </div>
            <div>
              <h4 className="text-xs tracking-[0.3em] uppercase text-gold/70 mb-6 font-light">
                Navigate
              </h4>
              <ul className="space-y-3">
                {[
                  { label: "Home", id: "hero" },
                  { label: "Collection", id: "collection" },
                  { label: "About", id: "about" },
                  { label: "Contact", id: "contact" },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      data-ocid="footer.link"
                      onClick={() => scrollTo(link.id)}
                      className="text-sm text-muted-foreground hover:text-gold transition-colors font-light tracking-wide"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs tracking-[0.3em] uppercase text-gold/70 mb-6 font-light">
                Contact
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold/50 mt-0.5 shrink-0" />
                  <span className="text-sm text-muted-foreground font-light leading-relaxed">
                    Kolat Road, Sanand,
                    <br />
                    Ahmedabad 382110, Gujarat
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold/50 shrink-0" />
                  <span className="text-sm text-muted-foreground font-light">
                    venkateshjadhav73@gmail.com
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold/50 shrink-0" />
                  <span className="text-sm text-muted-foreground font-light">
                    9146678141
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gold/20 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground/40 tracking-wide">
              © new Date().getFullYear()Monarch Global Ventures · Lumière
              Parfums. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/40">
              Built with ♥ using" "
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
