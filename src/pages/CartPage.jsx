import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, slideRight } from "@/hooks/useMotionVariants";
import { useCart } from "@/context/CartContext";
import Reveal from "@/components/ui/Reveal";
import { ShoppingBag, Trash2, ArrowLeft, ShieldCheck, Truck, Loader2 } from "lucide-react";

export default function CartPage() {
  const navigate = useNavigate();
  const { cart, remove, update, total, add } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  
  // All prices are inclusive, so Grand Total = Subtotal
  const grand = total;

  // ✅ 1. FETCH REMOTE CART ON MOUNT
  useEffect(() => {
    const fetchRemoteCart = async () => {
      const userData = localStorage.getItem("animora_user_data");
      const parsedData = userData ? JSON.parse(userData) : null;
      const mobile = parsedData?.phone || parsedData?.mobile;

      if (mobile) {
        setIsLoading(true);
        try {
          const response = await fetch(`https://admin.animoraprobiotic.com/api/cart/${mobile}`);
          const result = await response.json();

          // If local cart is empty, sync from server
          if (result.status && result.data?.length > 0) {
             if (cart.length === 0) {
                result.data.forEach(item => add(item));
             }
          }
        } catch (error) {
          console.error("Error fetching remote cart:", error);
        } finally {
          setIsLoading(false);
        }
      }
    };

    fetchRemoteCart();
  }, []);

  // ✅ 2. SYNC QUANTITY UPDATES
  const handleUpdateQty = async (id, newQty) => {
    if (newQty < 1) return;
    
    update(id, newQty);

    const userData = localStorage.getItem("animora_user_data");
    const parsedData = userData ? JSON.parse(userData) : null;
    const mobile = parsedData?.phone || parsedData?.mobile;

    if (mobile) {
      try {
        await fetch(`https://admin.animoraprobiotic.com/api/cart/${mobile}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ product_id: id, qty: newQty })
        });
      } catch (err) {
        console.error("Failed to sync quantity update", err);
      }
    }
  };

  // ✅ 3. DELETE FROM API & LOCAL CART
  const handleDeleteItem = async (productId) => {
    const userData = localStorage.getItem("animora_user_data");
    const parsedData = userData ? JSON.parse(userData) : null;
    const mobile = parsedData?.phone || parsedData?.mobile;

    // Call local remove immediately for snappy UI
    remove(productId);

    if (mobile) {
      try {
        // DELETE API: https://animoraprobiotic.com/api/cart/{mobile}/{product_id}
        const response = await fetch(`https://admin.animoraprobiotic.com/api/cart/${mobile}/${productId}`, {
          method: "GET", // Using GET as per your provided URL structure
        });
        const result = await response.json();
        console.log("Delete status:", result.message);
      } catch (err) {
        console.error("Failed to delete item from remote cart", err);
      }
    }
  };

  if (isLoading && cart.length === 0) {
    return (
      <div className="pt-[68px] min-h-screen bg-white flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 text-emerald-600 animate-spin mb-4" />
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Retrieving Manifest...</p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="pt-[68px] min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6"
        >
          <ShoppingBag className="w-10 h-10 text-slate-300" />
        </motion.div>
        <Reveal>
          <h2 className="font-display font-bold text-3xl text-forest-900 mb-2">Your Cart is Empty</h2>
          <p className="text-slate-500 mb-8 max-w-xs mx-auto">
            You haven't added any products to your order yet.
          </p>
          <button 
            onClick={() => navigate("/products")}
            className="flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg"
          >
            <ArrowLeft size={18} /> Return to Catalog
          </button>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="pt-[68px] bg-white min-h-screen">
      <section className="py-12 md:py-20 px-5 md:px-7">
        <div className="max-w-[1300px] mx-auto">
          
          <div className="flex flex-col mb-12">
            <motion.button
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[2px] text-slate-400 hover:text-emerald-600 transition-colors mb-6"
              onClick={() => navigate("/products")}
            >
              <ArrowLeft size={14} /> Continue Selection
            </motion.button>
            <Reveal>
              <h1 className="font-display font-bold text-4xl md:text-6xl text-forest-900 tracking-tighter">
                Order <span className="text-emerald-600">Manifest</span>
              </h1>
              <p className="text-slate-500 text-[11px] font-black uppercase tracking-widest mt-2">
                Professional Grade Aquaculture Solutions
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 items-start">
            
            {/* ── ITEMS LIST ── */}
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {cart.map((item) => {
                  const itemImage = 
                    item.displayImage || 
                    (item.media && item.media.length > 0 
                      ? `https://admin.animoraprobiotic.com/${item.media[0].url.replace(/\\/g, "")}` 
                      : "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=400");

                  return (
                    <motion.div 
                      key={item.id} 
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="group bg-white border border-slate-200 rounded-[32px] p-4 md:p-6 flex flex-col sm:flex-row gap-6 items-center hover:border-emerald-100 hover:shadow-xl transition-all duration-500"
                    >
                      <div className="relative w-28 h-28 flex-shrink-0 overflow-hidden rounded-2xl bg-slate-50 flex items-center justify-center p-2">
                        <img 
                          src={itemImage} 
                          alt={item.title || item.name}
                          className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>

                      <div className="flex-1 text-center sm:text-left">
                        <h3 className="font-display font-bold text-xl text-forest-900 mb-1 leading-tight">
                          {item.title || item.name}
                        </h3>
                        <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[9px] font-black uppercase tracking-widest mb-4">
                          Category: {item.category?.category_name || "Fishery"}
                        </div>
                        
                        <div className="flex items-center justify-center sm:justify-start">
                          <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
                            <button 
                              onClick={() => handleUpdateQty(item.id, item.qty - 1)} 
                              className="w-8 h-8 flex items-center justify-center font-bold text-forest-900 hover:bg-white rounded-lg transition-all"
                            >
                              −
                            </button>
                            <span className="w-10 text-center font-bold text-sm text-forest-900">{item.qty}</span>
                            <button 
                              onClick={() => handleUpdateQty(item.id, item.qty + 1)} 
                              className="w-8 h-8 flex items-center justify-center font-bold text-forest-900 hover:bg-white rounded-lg transition-all"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="sm:text-right flex flex-col items-center sm:items-end gap-1 min-w-[120px]">
                        <div className="font-display font-black text-2xl text-forest-900">
                          ₹{(parseFloat(item.price) * item.qty).toLocaleString()}
                        </div>
                        <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-4">
                          ₹{parseFloat(item.price).toLocaleString()} / Unit
                        </div>
                        <button 
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* ── SUMMARY PANEL ── */}
            <div className="lg:sticky lg:top-[120px]">
              <Reveal variants={slideRight}>
                <div className="bg-slate-900 rounded-[40px] p-8 md:p-10 text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
                  
                  <h3 className="font-display font-bold text-2xl mb-8">Summary</h3>

                  <div className="space-y-5 mb-8">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 uppercase tracking-widest text-[10px] font-black">Subtotal</span>
                      <span className="font-bold text-lg">₹{total.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex justify-between items-center text-emerald-400">
                      <span className="uppercase tracking-widest text-[10px] font-black flex items-center gap-2 text-slate-400">
                         Logistics & Taxes
                      </span>
                      <span className="font-bold text-[10px] uppercase tracking-tighter">Included</span>
                    </div>
                    
                    <div className="flex justify-between items-center text-emerald-400">
                      <span className="uppercase tracking-widest text-[10px] font-black flex items-center gap-2 text-slate-400">
                        <Truck size={12} className="text-emerald-400" /> Delivery
                      </span>
                      <span className="font-bold text-[10px] uppercase tracking-tighter">Free</span>
                    </div>
                  </div>

                  <div className="h-px bg-white/10 my-8" />

                  <div className="flex justify-between items-end mb-10">
                    <div>
                      <span className="text-slate-500 font-bold uppercase text-[10px] tracking-[2px] block mb-1">Grand Total (Incl. All)</span>
                      <div className="text-4xl md:text-5xl font-display font-black text-white">
                        ₹{grand.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.02 }} 
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-emerald-500 text-slate-900 py-5 rounded-2xl font-display font-black text-xs uppercase tracking-[2px] transition-all flex items-center justify-center gap-3"
                    onClick={() => navigate("/order-now")}
                  >
                    Proceed to Checkout <ShieldCheck size={18} />
                  </motion.button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}