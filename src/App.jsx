import { Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import Layout from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { AlertTriangle, Construction } from "lucide-react";

// Components
import InquiryModal from "@/components/modals/InquiryModal";

// Pages
import HomePage           from "@/pages/HomePage";
import AboutPage          from "@/pages/AboutPage";
import ContactPage        from "@/pages/ContactPage";
import ServicesPage       from "@/pages/ServicesPage";
import ProductCatalog     from "@/pages/ProductCatalog"; 
import BlogListing        from "@/pages/BlogListing";
import BlogDetail         from "@/pages/BlogDetail";
import InquiryCart        from "@/pages/InquiryCart";
import ProductDetails     from "@/pages/ProductDetails";
import CartPage           from "@/pages/CartPage";
import Checkout           from "@/pages/Checkout";
import NotFoundPage       from "@/pages/NotFoundPage";
import WishlistPage       from "./pages/WishlistPage";
import OrderNow           from "./pages/OrderNow";
import OrderTrack from "./pages/OrderTrack";

export default function App() {
  return (
    <CartProvider>
      <Layout>
        {/* ── AUTO-INQUIRY MODAL (Triggers after 30s) ── */}
        <InquiryModal />

        <Routes>
          <Route path="/"                        element={<HomePage />} />
          <Route path="/about-us"                element={<AboutPage />} />
          <Route path="/contact-sales"           element={<ContactPage />} />
          <Route path="/services"                element={<ServicesPage />} />
          
          {/* ── DYNAMIC PRODUCT SYSTEM ── */}
          <Route path="/products"                element={<ProductCatalog />} />
          <Route path="/products/:categorySlug"  element={<ProductCatalog />} />
          <Route path="/wishlist"                element={<WishlistPage />} />
          <Route path="/product-details/:productSlug" element={<ProductDetails />} />
          
          {/* ── DYNAMIC BLOG SYSTEM ── */}
          <Route path="/blog"                    element={<BlogListing />} />
          <Route path="/blog/:id"                element={<BlogDetail />} />
          
          {/* ── ORDER & CHECKOUT SYSTEM ── */}
          <Route path="/order-now"               element={<OrderNow />} />
          <Route path="/cart"                    element={<CartPage />} />
          <Route path="/request-quote"           element={<InquiryCart />} />
          <Route path="/checkout"                element={<Checkout />} />
          <Route path="/track-order"             element={<OrderTrack />} />
          
          <Route path="/home"                    element={<Navigate to="/" replace />} />
          <Route path="*"                        element={<NotFoundPage />} />
        </Routes>
      </Layout>

      {/* ── STICKY FOOTER WARNING (RUNNING RIGHT TO LEFT) ── */}
      {/* <div className="fixed bottom-0 left-0 w-full z-[9999] bg-amber-500 text-forest-950 py-1.5 overflow-hidden border-t border-amber-600/30 shadow-[0_-4px_10px_rgba(0,0,0,0.1)]">
        <motion.div 
          animate={{ x: ["100%", "-100%"] }}
          transition={{ 
            repeat: Infinity, 
            duration: 30, 
            ease: "linear" 
          }}
          className="whitespace-nowrap flex items-center gap-8"
        >
          <div className="flex items-center gap-3">
            <Construction size={14} />
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[2px]">
              Notice: This digital terminal is currently under development & optimization phase. Some features may be limited.
            </span>
            <AlertTriangle size={14} />
          </div>
          
          <div className="flex items-center gap-3">
            <Construction size={14} />
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[2px]">
              Notice: This digital terminal is currently under development & optimization phase. Some features may be limited.
            </span>
            <AlertTriangle size={14} />
          </div>
        </motion.div>
      </div> */}
    </CartProvider>
  );
}