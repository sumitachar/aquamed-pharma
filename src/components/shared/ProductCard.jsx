import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeUp } from "@/hooks/useMotionVariants";
import { useCart } from "@/context/CartContext";
import { Loader2 } from "lucide-react";

export default function ProductCard({ product: p }) {
  const navigate = useNavigate();
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const handleAdd = async (e) => {
    e.stopPropagation();

    // 1. Update Local Global Context (Instant UI feedback)
    add(p);
    
    // 2. API Integration
    try {
      const userData = localStorage.getItem("animora_user_data");
      const parsedData = userData ? JSON.parse(userData) : null;
      
      // Check both 'phone' and 'mobile' keys to be safe
      const mobile = parsedData?.phone || parsedData?.mobile;

      if (mobile) {
        setIsSyncing(true);
        const response = await fetch(`https://admin.animoraprobiotic.com/api/cart/${mobile}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({
            product_id: p.id,
            qty: 1, 
          }),
        });

        const result = await response.json();

        // Match your Laravel API response structure: { status: true, ... }
        if (result.status) {
          setAdded(true);
        } else {
          console.warn("API Sync Failed:", result.message);
        }
      } else {
        // If no user mobile found, still show "Added" locally
        setAdded(true);
      }
    } catch (error) {
      console.error("Cart API Error:", error);
    } finally {
      setIsSyncing(false);
      // Reset the "Added" checkmark after a delay
      setTimeout(() => setAdded(false), 2000);
    }
  };

  const productTags = Array.isArray(p.tags) ? p.tags : [];

  const imageUrl =
    p.displayImage || 
    (p.media && p.media[0]?.url
      ? `https://admin.animoraprobiotic.com/${p.media[0].url.replace(/\\/g, "")}`
      : null) ||
    "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=800";

  return (
    <motion.div
      variants={fadeUp}
      className="card card-hover flex flex-col h-full cursor-pointer group"
      onClick={() => navigate(`/product-details/${p.slug}`)}
    >
      <div className="relative aspect-square overflow-hidden bg-primary-50">
        <img
          src={imageUrl}
          alt={p.title || p.name}
          loading="lazy"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=800";
          }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {p.sale_type && (
          <span className="badge badge-gold absolute top-3 right-3 shadow-sm">
            {p.sale_type}
          </span>
        )}

        <div className="absolute bottom-3 left-3 flex gap-1 flex-wrap">
          {productTags.slice(0, 2).map((t, index) => (
            <span key={index} className="badge badge-white">{t}</span>
          ))}
          {productTags.length === 0 && p.category?.category_name && (
            <span className="badge badge-white">{p.category.category_name}</span>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-amber-400 text-sm">★</span>
          <span className="font-bold text-[13px] text-forest-800">
            {p.avg_rating ? Number(p.avg_rating).toFixed(1) : "0.0"}
          </span>
          <span className="text-muted text-[11px]">({p.total_comments || 0} reviews)</span>
        </div>

        <h3 className="font-display font-bold text-lg text-forest-800 mb-2 line-clamp-1 group-hover:text-primary-600">
          {p.title || p.name}
        </h3>

        <p className="text-muted text-[13px] leading-relaxed mb-4 line-clamp-2">
          {p.short_desc || p.shortDesc}
        </p>

        <div className="separator mt-auto" />

        <div className="flex justify-between items-center mt-3">
          <div>
            <span className="font-display font-bold text-[22px] text-primary-700">₹{p.price}</span>
            <span className="text-muted text-[11px] ml-1 uppercase font-bold tracking-tighter">
              / {p.qty || p.unit}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            disabled={isSyncing}
            className="btn btn-primary btn-sm rounded-sm min-w-[95px] flex items-center justify-center gap-2"
            style={{
              background: added ? "#14532d" : "#059669",
              opacity: isSyncing ? 0.7 : 1,
              transition: "all 0.3s ease",
            }}
            onClick={handleAdd}
          >
            {isSyncing ? (
              <Loader2 className="animate-spin" size={16} />
            ) : added ? (
              "✓ Added"
            ) : (
              "+ Cart"
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}