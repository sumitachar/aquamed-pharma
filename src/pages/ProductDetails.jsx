import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { slideLeft, slideRight } from "@/hooks/useMotionVariants";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/shared/ProductCard";
import Reveal from "@/components/ui/Reveal";
import { 
  Loader2, ShieldCheck, Star, ArrowLeft, Play, 
  Pause, Beaker, CheckCircle2, Heart 
} from "lucide-react";

const TABS = [
  { id: "overview", label: "Product Profile" },
  { id: "dosage", label: "Application & Dosage" },
  { id: "storage", label: "Safety & Storage" }
];

const ADMIN_BASE_URL = "https://admin.animoraprobiotic.com";

export default function ProductDetails() {
  const { productSlug } = useParams();
  const navigate = useNavigate();
  const { add, toggleWishlist, isInWishlist } = useCart();
  
  const videoRef = useRef(null);
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("overview");
  const [added, setAdded] = useState(false);
  const [activeMedia, setActiveMedia] = useState(0); 
  const [isPlaying, setIsPlaying] = useState(false);

  const isFavorite = product ? isInWishlist(product.id) : false;

  const getFullImageUrl = (path) => {
    if (!path) return "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=800";
    if (path.startsWith("http")) return path;
    // Removing extra backslashes just like in your Card reference
    const cleanPath = path.replace(/\\/g, "");
    return `${ADMIN_BASE_URL}${cleanPath.startsWith("/") ? "" : "/"}${cleanPath}`;
  };

  useEffect(() => {
    const fetchProductDetails = async () => {
      if (!productSlug) return;
      setLoading(true);
      try {
        const response = await fetch(`${ADMIN_BASE_URL}/api/product-details/${productSlug}`);
        const json = await response.json();
        if (json.status) {
          setProduct(json.data);
          if (json.data.category?.slug) fetchRelated(json.data.category.slug, json.data.id);
        }
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchRelated = async (categorySlug, currentId) => {
      try {
        const res = await fetch(`${ADMIN_BASE_URL}/api/products?category=${categorySlug}`);
        const json = await res.json();
        if (json.status) {
          const filtered = json.data.data.filter(p => p.id !== currentId).slice(0, 3);
          setRelated(filtered);
        }
      } catch (e) { console.error(e); }
    };

    fetchProductDetails();
    window.scrollTo(0, 0);
  }, [productSlug]);

  const handleAdd = async () => {
    // 1. Update Local UI state via context
    add(product, qty);
    
    // 2. Sync with Backend API (Based on your reference logic)
    try {
      const userData = localStorage.getItem("animora_user_data");
      const parsedData = userData ? JSON.parse(userData) : null;
      const mobile = parsedData?.phone || parsedData?.mobile;

      if (mobile) {
        setIsSyncing(true);
        const response = await fetch(`${ADMIN_BASE_URL}/api/cart/${mobile}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({
            product_id: product.id,
            qty: qty, 
          }),
        });

        const result = await response.json();
        if (result.status) {
          setAdded(true);
        }
      } else {
        // Fallback if user is not logged in
        setAdded(true);
      }
    } catch (error) {
      console.error("Cart Sync Error:", error);
    } finally {
      setIsSyncing(false);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center gap-4 bg-white">
        <Loader2 className="w-10 h-10 animate-spin text-emerald-600" />
        <p className="text-slate-900 font-black uppercase tracking-[2px] text-[10px]">Retrieving Formulation...</p>
      </div>
    );
  }

  if (!product) return (
    <div className="h-screen flex flex-col items-center justify-center bg-white p-6 text-center">
      <Beaker className="w-12 h-12 text-slate-400 mb-4" />
      <h2 className="text-xl font-bold text-slate-900 mb-2 text-forest-900">Formulation Not Found</h2>
      <button onClick={() => navigate("/products")} className="btn btn-primary px-8">Return to Catalog</button>
    </div>
  );

  const media = [
    { type: 'image', url: getFullImageUrl(product.image || product.media?.[0]?.url) },
    ...(product.media?.slice(1).map(m => ({ type: 'image', url: getFullImageUrl(m.url) })) || []),
    ...(product.video_url ? [{ type: 'video', url: product.video_url }] : [])
  ];

  const tabContent = {
    overview: product.overview || product.short_desc || "Details coming soon.",
    dosage: product.dosage || "Consult technical support for application rates.",
    storage: product.storage || "Store in a cool, dry place below 30°C.",
  };

  const toggleVideo = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) { videoRef.current.play(); setIsPlaying(true); }
      else { videoRef.current.pause(); setIsPlaying(false); }
    }
  };

  return (
    <div className="pt-[68px] bg-white min-h-screen text-slate-900">
      <section className="py-8 md:py-16 px-5 md:px-7">
        <div className="max-w-[1300px] mx-auto">
          
          <motion.button
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[2px] text-slate-600 hover:text-emerald-700 mb-8"
            onClick={() => navigate("/products")}
          >
            <ArrowLeft size={14} /> Catalog / {product.category?.category_name}
          </motion.button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-start">
            
            {/* ── LEFT COLUMN: MEDIA ── */}
            <div className="lg:sticky lg:top-[120px] w-full">
              <Reveal variants={slideLeft}>
                <div className="relative group rounded-[40px] bg-slate-50 border border-slate-200 overflow-hidden aspect-square flex items-center justify-center p-8">
                  
                  <button 
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-6 right-6 z-20 w-12 h-12 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
                  >
                    <Heart size={20} className={isFavorite ? "fill-red-500 text-red-500" : "text-slate-400"} />
                  </button>

                  <AnimatePresence mode="wait">
                    {media[activeMedia]?.type === 'video' ? (
                      <motion.div key="video" className="relative w-full h-full bg-black rounded-3xl overflow-hidden">
                        <video ref={videoRef} src={media[activeMedia].url} className="w-full h-full object-cover opacity-80" loop muted playsInline />
                        <button onClick={toggleVideo} className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white">
                            {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
                          </div>
                        </button>
                      </motion.div>
                    ) : (
                      <motion.img
                        key={activeMedia}
                        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }}
                        src={media[activeMedia]?.url}
                        className="max-w-full max-h-full object-contain drop-shadow-2xl"
                        alt={product.title}
                        onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=800"; }}
                      />
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex gap-4 mt-6 overflow-x-auto no-scrollbar pb-2">
                  {media.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => { setActiveMedia(i); setIsPlaying(false); }}
                      className={`relative w-20 h-20 rounded-2xl flex-shrink-0 overflow-hidden border-2 transition-all p-1 bg-white
                        ${activeMedia === i ? "border-emerald-600 shadow-md scale-105" : "border-slate-200 opacity-60 hover:opacity-100"}`}
                    >
                      <img src={item.url} className="w-full h-full object-contain rounded-xl" alt="" onError={(e) => { e.target.src = "https://via.placeholder.com/150"; }} />
                      {item.type === 'video' && <div className="absolute inset-0 bg-black/20 flex items-center justify-center text-white"><Play size={12} fill="white" /></div>}
                    </button>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* ── RIGHT COLUMN: INFO ── */}
            <div className="w-full">
              <Reveal variants={slideRight}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-[10px] font-black uppercase tracking-widest mb-6">
                  <ShieldCheck size={12} /> GMP & ISO Certified
                </div>

                <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-slate-900 mb-6 leading-[1.1] tracking-tighter">
                  {product.title}
                </h1>

                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <Star size={16} className="fill-amber-500 text-amber-500" />
                    <span className="font-bold text-slate-900 text-sm">{product.avg_rating || "4.8"}</span>
                    <span className="text-slate-500 text-xs">({product.total_comments || 0} Reviews)</span>
                  </div>
                  <div className="h-4 w-[1px] bg-slate-300" />
                  <span className="text-slate-600 text-[10px] font-black uppercase tracking-widest">Protocol Tested</span>
                </div>

                <p className="text-slate-600 text-lg leading-relaxed mb-10 font-medium">
                  {product.short_desc}
                </p>

                {/* Pricing & Add to Cart (Dark theme container) */}
                <div className="bg-slate-900 rounded-[40px] p-8 md:p-10 relative overflow-hidden shadow-2xl">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-8 gap-2 relative z-10">
                    <div className="flex items-baseline gap-3">
                      <span className="text-5xl font-display font-black text-white">
                        ₹{parseFloat(product.price).toLocaleString()}
                      </span>
                      <span className="font-bold text-xs uppercase tracking-widest text-emerald-400">/ {product.qty_display || product.unit || "Unit"}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 relative z-10">
                    <div className="flex items-center justify-between bg-white/10 rounded-2xl p-1 border border-white/10">
                      <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-12 h-12 flex items-center justify-center font-bold hover:bg-white/20 rounded-xl transition-all text-white">−</button>
                      <span className="w-12 text-center font-bold text-lg text-white">{qty}</span>
                      <button onClick={() => setQty(qty + 1)} className="w-12 h-12 flex items-center justify-center font-bold hover:bg-white/20 rounded-xl transition-all text-white">+</button>
                    </div>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      disabled={isSyncing}
                      className={`flex-1 py-5 rounded-2xl font-display font-black text-xs uppercase tracking-[2px] transition-all flex items-center justify-center gap-2
                        ${added ? "bg-emerald-800 text-white" : "bg-emerald-500 hover:bg-emerald-400 text-slate-900"} 
                        ${isSyncing ? "opacity-70" : "opacity-100"}`}
                      onClick={handleAdd}
                    >
                      {isSyncing ? (
                        <Loader2 className="animate-spin" size={18} />
                      ) : added ? (
                        <><CheckCircle2 size={16} /> Added to Manifest</>
                      ) : (
                        `Add to Cart — ₹${(parseFloat(product.price) * qty).toLocaleString()}`
                      )}
                    </motion.button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-20">
            <div className="flex gap-10 border-b border-slate-200 mb-10 overflow-x-auto no-scrollbar">
              {TABS.map((t) => (
                <button 
                  key={t.id} onClick={() => setTab(t.id)}
                  className={`pb-5 text-[11px] font-black uppercase tracking-[3px] transition-all relative whitespace-nowrap
                    ${tab === t.id ? "text-emerald-700" : "text-slate-500 hover:text-slate-900"}`}
                >
                  {t.label}
                  {tab === t.id && <motion.div layoutId="tabLine" className="absolute bottom-0 left-0 right-0 h-[3px] bg-emerald-700 rounded-full" />}
                </button>
              ))}
            </div>
            <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
              <p className="text-slate-700 text-lg leading-[2] whitespace-pre-line font-medium">
                {tabContent[tab]}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-24 px-5 md:px-7 bg-slate-50 border-t border-slate-200">
          <div className="max-w-[1300px] mx-auto">
            <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight mb-12">
              Complementary <span className="text-emerald-700">Solutions</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}