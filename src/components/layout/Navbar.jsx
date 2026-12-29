import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Heart,
  Menu,
  X,
  ChevronDown,
  Microscope,
  Waves,
  FlaskConical,
  ArrowRight,
  PhoneCall,
  LayoutGrid,
  Loader2,
  Leaf,
  PackageSearch, // Added for Tracking
} from "lucide-react";
import { useCart } from "@/context/CartContext";

// Constants for non-dynamic links
const MOBILE_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about-us" },
  { label: "Services", to: "/services" },
  { label: "Blog", to: "/blog" },
  { label: "Contact Us", to: "/contact-sales" },
];

// Helper to map API icon strings to Lucide Components
const IconRenderer = ({ iconName, className }) => {
  const icons = {
    Waves: <Waves className={className} />,
    FlaskConical: <FlaskConical className={className} />,
    Microscope: <Microscope className={className} />,
    Leaf: <Leaf className={className} />,
  };
  return icons[iconName] || <Microscope className={className} />;
};

// Helper for Category Colors
const getCategoryColor = (slug) => {
  if (slug.includes("fishery")) return "bg-blue-50 text-blue-600";
  if (slug.includes("agriculture")) return "bg-emerald-50 text-emerald-600";
  return "bg-purple-50 text-purple-600";
};

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { count, wishlist } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // API States
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "https://admin.animoraprobiotic.com/api/category",
        );
        const json = await response.json();
        // console.log("fetchCategories",json.data)
        if (json.status) {
          setCategories(json.data);
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "unset";
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === "/";
  const isTransparent = isHome && !scrolled;

  const linkClass = (path) => `
    relative px-3 py-2 text-[13px] font-bold tracking-wide transition-all duration-300
    ${
      location.pathname === path
        ? isTransparent
          ? "text-white scale-105"
          : "text-primary-600"
        : isTransparent
          ? "text-white/70 hover:text-white"
          : "text-forest-700 hover:text-primary-600"
    }
  `;

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] px-4 sm:px-8 pt-4 pointer-events-none">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`mx-auto max-w-[1350px] h-[72px] flex items-center justify-between px-6 rounded-2xl transition-all duration-500 pointer-events-auto ${
          isTransparent
            ? "bg-white/5 border border-white/10 backdrop-blur-md"
            : "bg-white/95 border border-slate-200 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
        }`}
      >
        {/* Logo Section */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 group"
          >
            <div className="w-20 h-20 rounded-xl flex items-center justify-center overflow-hidden">
              <img
                src="/assets/logo.png"
                alt="Animora Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="hidden xl:block text-left">
              <span
                className={`block font-display font-bold text-lg leading-tight ${isTransparent ? "text-white" : "text-forest-900"}`}
              >
                Animora
              </span>
              <span
                className={`block text-[8px] font-black uppercase tracking-[1.5px] ${isTransparent ? "text-primary-300" : "text-primary-600"}`}
              >
                Probiotics & Supplement Formulation LLP.
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            <button onClick={() => navigate("/")} className={linkClass("/")}>
              Home
            </button>
            <button
              onClick={() => navigate("/about-us")}
              className={linkClass("/about-us")}
            >
              About
            </button>

            {/* Dynamic Products Dropdown */}
            <div className="relative group">
              <button
                className={`flex items-center gap-1 px-3 py-2 text-[13px] font-bold ${isTransparent ? "text-white/70 hover:text-white" : "text-forest-700"}`}
              >
                Products{" "}
                <ChevronDown
                  size={14}
                  className="opacity-50 group-hover:rotate-180 transition-transform"
                />
              </button>

              <div className="absolute top-full left-0 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <div className="w-[300px] bg-white rounded-2xl shadow-2xl border border-slate-100 p-2">
                  {loading ? (
                    <div className="flex items-center justify-center p-6 gap-2 text-slate-400 text-xs">
                      <Loader2 className="animate-spin w-4 h-4" /> Loading
                      Categories...
                    </div>
                  ) : (
                    categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => navigate(`/products/${cat.slug}`)}
                        className="flex items-center gap-3 p-3 w-full rounded-xl hover:bg-slate-50 text-left group/item"
                      >
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-transform group-hover/item:scale-110 ${getCategoryColor(cat.slug)}`}
                        >
                          <IconRenderer
                            iconName={cat.icon}
                            className="w-5 h-5"
                          />
                        </div>
                        <div>
                          <div className="text-[13px] font-bold text-forest-900">
                            {cat.category_name}
                          </div>
                          <div className="text-[10px] text-slate-400 font-medium uppercase tracking-tight">
                            {cat.label}
                          </div>
                        </div>
                      </button>
                    ))
                  )}
                  <div className="border-t border-slate-50 mt-1 pt-1">
                    <button
                      onClick={() => navigate("/products")}
                      className="flex items-center justify-between w-full p-3 text-[11px] font-bold text-primary-600 hover:bg-primary-50 rounded-xl transition-colors"
                    >
                      View All Products <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate("/blog")}
              className={linkClass("/blog")}
            >
              Blog
            </button>
            <button
              onClick={() => navigate("/contact-sales")}
              className={linkClass("/contact-sales")}
            >
              Contact
            </button>
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3">
          {/* Track Order Button */}
          <button
            onClick={() => navigate("/track-order")}
            className={`hidden xl:flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] font-bold transition-colors ${
              isTransparent 
                ? "text-white/90 hover:bg-white/10" 
                : "text-forest-800 hover:bg-slate-100"
            }`}
          >
            <PackageSearch size={16} className="text-emerald-500" />
            <span>Track Order</span>
          </button>

          <a
            href="tel:+918293426985"
            className={`hidden xl:flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] font-bold transition-colors ${isTransparent ? "text-white/90 hover:bg-white/10" : "text-forest-800 hover:bg-slate-100"}`}
          >
            <PhoneCall size={14} className="text-primary-500" />
            <span>Support</span>
          </a>

          {/* Cart Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/cart")}
            className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all ${isTransparent ? "bg-white/10 text-white border border-white/10" : "bg-primary-50 text-primary-700 border border-primary-100"}`}
          >
            <ShoppingCart size={18} strokeWidth={2.5} />
            {count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-accent text-forest-900 text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                {count}
              </span>
            )}
          </motion.button>

          <button
            onClick={() => navigate("/request-quote")}
            className="hidden sm:flex btn btn-primary !rounded-xl !px-6 !py-2.5 !text-[11px] !font-black uppercase tracking-wider shadow-lg shadow-primary-600/20"
          >
            Request Quote
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-xl transition-colors ${isTransparent ? "text-white hover:bg-white/10" : "text-forest-900 hover:bg-slate-100"}`}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="absolute top-[92px] left-4 right-4 bg-white rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-slate-100 p-4 flex flex-col pointer-events-auto max-h-[calc(100vh-120px)] overflow-y-auto no-scrollbar"
          >
            {/* Quick Links */}
            <div className="grid grid-cols-1 gap-1 mb-6">
              {MOBILE_LINKS.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => navigate(link.to)}
                  className={`flex items-center justify-between p-4 w-full rounded-2xl transition-all ${location.pathname === link.to ? "bg-primary-50 text-primary-700" : "hover:bg-slate-50 text-forest-900"}`}
                >
                  <span className="font-display font-bold text-base">
                    {link.label}
                  </span>
                  <ArrowRight size={16} className="opacity-20" />
                </button>
              ))}
              
              {/* Added Track Order to Mobile Menu */}
              <button
                onClick={() => navigate("/track-order")}
                className={`flex items-center justify-between p-4 w-full rounded-2xl transition-all ${location.pathname === "/track-order" ? "bg-emerald-50 text-emerald-700" : "hover:bg-slate-50 text-forest-900"}`}
              >
                <span className="font-display font-bold text-base flex items-center gap-2">
                  Track Your Order
                </span>
                <PackageSearch size={18} className="text-emerald-500" />
              </button>
{/* 
              <button
                onClick={() => navigate("/wishlist")}
                className={`flex items-center justify-between p-4 w-full rounded-2xl transition-all ${location.pathname === "/wishlist" ? "bg-rose-50 text-rose-700" : "hover:bg-slate-50 text-forest-900"}`}
              >
                <span className="font-display font-bold text-base flex items-center gap-2">
                  My Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
                </span>
                <Heart size={16} className={wishlist.length > 0 ? "text-rose-500 fill-rose-500" : "opacity-20"} />
              </button> */}
            </div>

            {/* Dynamic Product Categories */}
            <div className="px-2 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <LayoutGrid size={14} className="text-primary-600" />
                <h3 className="text-[10px] font-black uppercase tracking-[2px] text-slate-400">
                  Product Categories
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={() => navigate("/products")}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-forest-900"
                >
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm border border-slate-100 text-xl">
                    📦
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-[15px] leading-tight">
                      All Products
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Full biotechnology range
                    </p>
                  </div>
                </button>

                {!loading &&
                  categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => navigate(`/products/${cat.slug}`)}
                      className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-forest-900"
                    >
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm border border-white ${getCategoryColor(cat.slug)}`}
                      >
                        <IconRenderer iconName={cat.icon} className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-[15px] leading-tight">
                          {cat.category_name}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {cat.label}
                        </p>
                      </div>
                    </button>
                  ))}
              </div>
            </div>

            {/* Support Footer */}
            <div className="mt-auto p-6 bg-forest-950 rounded-[24px] text-white">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-primary-400 text-[9px] font-black uppercase tracking-widest mb-1">
                    Expert Support
                  </p>
                  <p className="text-white font-display font-bold text-lg">
                    +91 82934 26985
                  </p>
                </div>
                <div className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center border border-white/10">
                  <PhoneCall size={20} className="text-primary-400" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={() => navigate("/request-quote")}
                  className="w-full bg-primary-600 py-4 rounded-xl font-bold text-sm"
                >
                  Request a Quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}