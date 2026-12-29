import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { slideLeft, slideRight } from "@/hooks/useMotionVariants";
import { useCart } from "@/context/CartContext";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";
import { ShieldCheck, Loader2, Package } from "lucide-react";

const INIT_FORM = { name: "", email: "", phone: "", address: "", city: "", state: "", pin: "" };

export default function OrderNow() {
  const navigate = useNavigate();
  const { cart, total, clear } = useCart();

  const [form, setForm] = useState(() => {
    // 1. Check if an inquiry was already submitted
    const isInquirySubmitted = localStorage.getItem("animora_inquiry_submitted") === "true";
    const savedUserData = localStorage.getItem("animora_user_data");
    const parsedUser = savedUserData ? JSON.parse(savedUserData) : null;

    if (isInquirySubmitted && parsedUser) {
      return {
        ...INIT_FORM,
        name: parsedUser.name || "",
        phone: parsedUser.phone || "",
        address: parsedUser.address || "",
        pin: parsedUser.postalCode || "", // Mapping postalCode to pin
        // Email, City, and State usually aren't in the inquiry modal, 
        // but we keep them empty for the user to fill.
      };
    }

    // 2. Fallback to checkout-specific draft or empty form
    const savedDraft = localStorage.getItem("animora_checkout_form");
    return savedDraft ? JSON.parse(savedDraft) : INIT_FORM;
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const grand = total;

  useEffect(() => {
    localStorage.setItem("animora_checkout_form", JSON.stringify(form));
  }, [form]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmitOrder = async () => {
    if (!form.name || !form.phone || !form.email || !form.address || !form.city || !form.state || !form.pin) {
      alert("Please fill in all required fields to proceed.");
      return;
    }

    setIsSubmitting(true);

    const payload = {
      name: form.name,
      mobile: form.phone,
      email: form.email,
      address: form.address,
      city: form.city,
      state: form.state,
      pin: form.pin,
      coupon: "",
      coupon_value: 0,
      items: cart.map(item => ({
        product_id: item.id,
        qty: item.qty
      }))
    };

    try {
      const response = await fetch("https://admin.animoraprobiotic.com/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        setOrderSuccess(true);
        clear();
        localStorage.removeItem("animora_checkout_form");
        window.scrollTo(0, 0);
      } else {
        alert(result.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Order Submission Error:", error);
      alert("Failed to connect to server.");
    } finally {
      setIsSubmitting(false);
    }
  };

// Updated Success State for OrderNow.jsx

if (orderSuccess) {
  return (
    <div className="pt-[68px] min-h-screen flex items-center justify-center bg-slate-50 px-6">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[40px] shadow-2xl p-10 md:p-16 max-w-[600px] w-full text-center border border-slate-200"
      >
        <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center text-4xl mx-auto mb-6 border border-emerald-100">
          ✅
        </div>
        
        <h2 className="font-display font-bold text-4xl text-slate-900 mb-4 tracking-tight">
          Order Received!
        </h2>
        
        <p className="text-slate-600 mb-8 font-medium leading-relaxed">
          Thank you, <span className="text-emerald-700 font-bold">{form.name}</span>. 
          Your order has been placed successfully in our system.
        </p>

        <div className="bg-emerald-50 rounded-3xl p-8 mb-8 text-center border border-emerald-100">
          <div className="text-emerald-800 font-display font-bold text-lg mb-2">
            What Happens Next?
          </div>
          <p className="text-emerald-700/80 text-sm font-semibold leading-relaxed">
            Our customer service team will review your requisition and contact you shortly 
            via phone or email to confirm dispatch details and delivery timelines.
          </p>
        </div>

        <button 
          className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-slate-800 transition-all shadow-lg"
          onClick={() => navigate("/")}
        >
          Return to Home
        </button>
        
        {/* <p className="mt-6 text-[10px] text-slate-400 font-black uppercase tracking-[2px]">
          Ref ID: {new Date().getTime().toString().slice(-8)}
        </p> */}
      </motion.div>
    </div>
  );
}

  return (
    <div className="pt-[68px] bg-white min-h-screen">
      <PageHero 
        eyebrow="Order Processing" 
        title="Finalize Order" 
        subtitle="Please confirm your delivery details to complete the requisition." 
      />

      <section className="py-20 px-7 bg-white">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 items-start">

          {/* ── LEFT: SHIPPING FORM ── */}
          <Reveal variants={slideLeft}>
            <div className="bg-white rounded-[40px] border border-slate-200 p-8 md:p-12 shadow-md">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold">1</div>
                <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight">Shipping Information</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-700 uppercase tracking-widest ml-1">Full Name *</label>
                  <input className="w-full bg-white border-2 border-slate-200 rounded-xl px-5 py-4 text-slate-900 font-semibold outline-none focus:border-emerald-500 transition-colors" name="name" value={form.name} onChange={handleChange} placeholder="Full Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-700 uppercase tracking-widest ml-1">Phone Number *</label>
                  <input className="w-full bg-white border-2 border-slate-200 rounded-xl px-5 py-4 text-slate-900 font-semibold outline-none focus:border-emerald-500 transition-colors" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
                </div>
              </div>

              <div className="mb-6 space-y-2">
                <label className="text-[11px] font-black text-slate-700 uppercase tracking-widest ml-1">Email Address *</label>
                <input className="w-full bg-white border-2 border-slate-200 rounded-xl px-5 py-4 text-slate-900 font-semibold outline-none focus:border-emerald-500 transition-colors" type="email" name="email" value={form.email} onChange={handleChange} placeholder="email@example.com" />
              </div>

              <div className="mb-6 space-y-2">
                <label className="text-[11px] font-black text-slate-700 uppercase tracking-widest ml-1">Full Address *</label>
                <textarea className="w-full bg-white border-2 border-slate-200 rounded-xl px-5 py-4 text-slate-900 font-semibold outline-none focus:border-emerald-500 transition-colors" name="address" value={form.address} onChange={handleChange} rows={3} placeholder="Full shipping address" />
              </div>

              <div className="grid grid-cols-3 gap-4">
                {["city", "state", "pin"].map((f) => (
                  <div key={f} className="space-y-2">
                    <label className="text-[11px] font-black text-slate-700 uppercase tracking-widest ml-1">{f} *</label>
                    <input className="w-full bg-white border-2 border-slate-200 rounded-xl px-4 py-4 text-slate-900 font-semibold outline-none focus:border-emerald-500 transition-colors capitalize" name={f} value={form[f]} onChange={handleChange} placeholder={f} />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ── RIGHT: SUMMARY ── */}
          <Reveal variants={slideRight}>
            <div className="bg-slate-900 rounded-[40px] p-8 text-white shadow-2xl sticky top-[100px] border border-slate-800">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-900 flex items-center justify-center font-bold text-sm">2</div>
                <h3 className="font-display font-bold text-xl tracking-tight text-white">Order Review</h3>
              </div>

              <div className="space-y-4 mb-8 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map((item) => {
                  const itemImage = item.displayImage || (item.media && item.media[0]?.url 
                    ? `https://admin.animoraprobiotic.com/${item.media[0].url.replace(/\\/g, "")}` : "");

                  return (
                    <div key={item.id} className="flex gap-4 items-center bg-white/5 p-3 rounded-2xl border border-white/10">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-white/10 flex-shrink-0">
                        <img src={itemImage} className="w-full h-full object-cover" alt="" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold truncate text-white">{item.name || item.title}</div>
                        <div className="text-[9px] text-slate-400 font-black">Qty: {item.qty}</div>
                      </div>
                      <div className="text-xs font-bold text-emerald-400">₹{(item.price * item.qty).toLocaleString()}</div>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-xs text-slate-400 font-semibold">
                  <span>Subtotal</span>
                  <span className="text-white">₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-400 font-semibold">
                  <span>Taxes & Logistics</span>
                  <span className="text-emerald-400">Included</span>
                </div>
              </div>

              <div className="h-[1px] bg-white/10 mb-6" />

              <div className="flex justify-between items-end mb-10">
                <span className="text-slate-500 font-bold uppercase text-[10px] tracking-[2px]">Total Payable</span>
                <div className="text-4xl font-display font-black text-white">₹{grand.toLocaleString()}</div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={handleSubmitOrder}
                disabled={isSubmitting}
                className="w-full bg-emerald-500 text-slate-900 py-5 rounded-2xl font-display font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl"
              >
                {isSubmitting ? (
                  <><Loader2 className="animate-spin" size={18} /> Syncing...</>
                ) : (
                  <><Package size={18} /> Confirm Order</>
                )}
              </motion.button>
              
              <p className="mt-6 text-center text-[9px] text-slate-500 font-black tracking-widest uppercase flex items-center justify-center gap-2">
                <ShieldCheck size={12} className="text-emerald-500" /> Professional Requisition
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}