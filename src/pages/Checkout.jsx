import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { slideLeft, slideRight, fadeUp } from "@/hooks/useMotionVariants";
import { useCart } from "@/context/CartContext";
import { useRazorpay } from "@/hooks/useRazorpay";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";
import { ShieldCheck, Truck, CreditCard, ChevronRight, CheckCircle2, PackageCheck, Lock } from "lucide-react";

const INIT_FORM = { name: "", email: "", phone: "", address: "", city: "", state: "", pin: "" };

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, total, count, clear } = useCart();
  const { loading, openCheckout } = useRazorpay();

  // Load saved form data from local storage if exists
  const [form, setForm] = useState(() => {
    const saved = localStorage.getItem("animora_checkout_form");
    return saved ? JSON.parse(saved) : INIT_FORM;
  });

  const [paid, setPaid] = useState(false);
  const [paymentId, setPaymentId] = useState("");

  const gst = Math.round(total * 0.18);
  const grand = total + gst;

  // Persist form data as user types
  useEffect(() => {
    localStorage.setItem("animora_checkout_form", JSON.stringify(form));
  }, [form]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePay = () => {
    // Note: Button is disabled initially, this function won't trigger until enabled
    if (!form.name || !form.email || !form.phone || !form.address) {
      alert("Please provide all required shipping information marked with *");
      return;
    }

    openCheckout({
      amount: grand,
      prefill: { name: form.name, email: form.email, contact: form.phone },
      onSuccess: (response) => {
        setPaymentId(response.razorpay_payment_id);
        clear(); // Clear cart from context and local storage
        localStorage.removeItem("animora_checkout_form"); // Clear saved form
        setPaid(true);
        window.scrollTo(0, 0);
      },
    });
  };

  /* ── SUCCESS STATE ── */
  if (paid) {
    return (
      <div className="pt-[68px] min-h-screen flex items-center justify-center bg-[#f8fafc] px-6">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-[40px] shadow-2xl shadow-forest-900/10 p-10 md:p-16 max-w-[600px] w-full text-center relative overflow-hidden border border-slate-100"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-green-500" />
          
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}
            className="w-24 h-24 rounded-full bg-green-50 flex items-center justify-center text-4xl mx-auto mb-8 border border-green-100"
          >
            ✅
          </motion.div>

          <h2 className="font-display font-bold text-4xl text-forest-900 mb-4 tracking-tight">Order Confirmed!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Thank you, <span className="text-forest-900 font-bold">{form.name}</span>. Your aquaculture solutions are being prepared for dispatch. A confirmation email has been sent to {form.email}.
          </p>

          <div className="bg-slate-50 rounded-3xl p-8 mb-10 text-left border border-slate-100">
            <div className="flex justify-between mb-4">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Transaction ID</span>
              <span className="text-forest-900 font-mono text-sm">{paymentId || "PAY_XXXX_12345"}</span>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-2xl font-display font-black text-forest-900">₹{grand.toLocaleString()}</div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">Paid via Razorpay</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-forest-800">{count} Items</div>
                <div className="text-[11px] text-green-600 font-bold uppercase tracking-widest flex items-center gap-1 justify-end">
                  <CheckCircle2 size={10} /> Free Express Shipping
                </div>
              </div>
            </div>
          </div>

          <motion.button 
            whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}
            className="w-full bg-forest-900 text-white py-5 rounded-2xl font-display font-black text-sm uppercase tracking-widest shadow-xl shadow-forest-900/20"
            onClick={() => navigate("/")}
          >
            Return to Dashboard
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-[68px] bg-white min-h-screen">
      <PageHero 
        eyebrow="Secure Checkout" 
        title="Review & Confirm" 
        subtitle="Professional grade aquaculture pharmaceuticals delivered to your doorstep." 
      />

      <section className="py-20 px-7 bg-[#fbfcfd]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 items-start">

          {/* ── LEFT: REQUISITION FORM ── */}
          <Reveal variants={slideLeft}>
            <div className="bg-white rounded-[40px] border border-slate-100 p-8 md:p-12 shadow-sm">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-full bg-forest-900 text-white flex items-center justify-center font-bold">1</div>
                <h2 className="font-display font-bold text-2xl text-forest-800 tracking-tight">Shipping Details</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name *</label>
                  <input 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 text-forest-900 focus:ring-2 focus:ring-forest-500/10 focus:border-forest-500 transition-all outline-none" 
                    name="name" value={form.name} onChange={handleChange} placeholder="Contact Person" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number *</label>
                  <input 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 text-forest-900 focus:ring-2 focus:ring-forest-500/10 focus:border-forest-500 transition-all outline-none" 
                    name="phone" value={form.phone} onChange={handleChange} placeholder="+91" 
                  />
                </div>
              </div>

              <div className="mb-6 space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address *</label>
                <input 
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 text-forest-900 focus:ring-2 focus:ring-forest-500/10 focus:border-forest-500 transition-all outline-none" 
                  type="email" name="email" value={form.email} onChange={handleChange} placeholder="Official Email" 
                />
              </div>

              <div className="mb-6 space-y-2">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Farm / Delivery Address *</label>
                <textarea 
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-5 py-4 text-forest-900 focus:ring-2 focus:ring-forest-500/10 focus:border-forest-500 transition-all outline-none resize-none" 
                  name="address" value={form.address} onChange={handleChange} rows={3} placeholder="Full street address..." 
                />
              </div>

              <div className="grid grid-cols-3 gap-4 mb-10">
                {["city", "state", "pin"].map((f) => (
                  <div key={f} className="space-y-2">
                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">{f} *</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 text-forest-900 focus:ring-2 focus:ring-forest-500/10 focus:border-forest-500 transition-all outline-none capitalize" 
                      name={f} value={form[f]} onChange={handleChange} placeholder={f} 
                    />
                  </div>
                ))}
              </div>

              {/* SECURE PAYMENT BADGE */}
              <div className="bg-slate-50 border border-slate-100 rounded-[32px] p-8 flex flex-col md:flex-row items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-3xl shadow-sm border border-slate-100">
                  <ShieldCheck className="text-green-600" size={32} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-forest-900 mb-1">Razorpay Secure Encryption</h3>
                  <p className="text-slate-500 text-xs leading-relaxed mb-3">Your transaction is protected by 256-bit SSL security. We support all Indian banks, UPI, and major cards.</p>
                  <div className="flex flex-wrap gap-2">
                    {["UPI", "Cards", "NetBanking"].map(tag => (
                      <span key={tag} className="text-[9px] font-black bg-white border border-slate-200 px-2 py-1 rounded-md text-slate-400 tracking-widest uppercase">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ── RIGHT: DATA SUMMARY ── */}
          <Reveal variants={slideRight}>
            <div className="bg-[#05110d] rounded-[40px] p-8 text-white shadow-2xl sticky top-[100px] overflow-hidden border border-white/5">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 rounded-full bg-accent text-forest-900 flex items-center justify-center font-bold text-sm">2</div>
                <h3 className="font-display font-bold text-xl tracking-tight">Order Review</h3>
              </div>

              <div className="space-y-4 mb-8 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center bg-white/5 p-3 rounded-2xl border border-white/5">
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-white/10 flex-shrink-0">
                      <img 
                        src={item.image || (item.media && item.media[0]?.url)} 
                        className="w-full h-full object-contain" 
                        alt={item.name} 
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold truncate leading-tight">{item.name || item.title}</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest font-black mt-1">Qty: {item.qty}</div>
                    </div>
                    <div className="text-sm font-bold text-accent">₹{(item.price * item.qty).toLocaleString()}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex justify-between text-sm text-white/50">
                  <span className="font-medium tracking-tight">Subtotal</span>
                  <span className="font-bold text-white">₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-white/50">
                  <span className="font-medium tracking-tight">GST (18%)</span>
                  <span className="font-bold text-white">₹{gst.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-accent">
                   <span className="flex items-center gap-2 font-black text-[10px] uppercase tracking-widest">
                    <Truck size={14} /> Express Shipping
                   </span>
                  <span className="font-black text-[10px] uppercase tracking-widest">Free ✓</span>
                </div>
              </div>

              <div className="h-[1px] bg-white/10 mb-8" />

              <div className="flex justify-between items-end mb-10">
                <span className="text-white/40 font-bold uppercase text-[10px] tracking-[2px]">Total Amount</span>
                <div className="text-4xl font-display font-black text-white leading-none">
                  ₹{grand.toLocaleString()}
                </div>
              </div>

              {/* DISABLED PAYMENT BUTTON (WORKING MODE) */}
              <div className="relative group">
                <button 
                  disabled={true}
                  className="w-full py-5 rounded-2xl font-display font-black text-sm uppercase tracking-widest transition-all bg-white/10 text-white/30 cursor-not-allowed border border-white/5 flex items-center justify-center gap-3"
                >
                  <Lock size={16} /> Checkout Paused
                </button>
                <div className="mt-4 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                    <p className="text-[10px] text-amber-500 font-bold uppercase tracking-wider text-center leading-relaxed">
                        ⚠️ Terminal is in working mode. <br/> Secure payments are currently disabled.
                    </p>
                </div>
              </div>
              
              <div className="mt-6 text-center text-[10px] text-white/30 font-black tracking-widest flex items-center justify-center gap-2 uppercase">
                 <ShieldCheck size={12} /> 256-BIT SSL SECURED
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}