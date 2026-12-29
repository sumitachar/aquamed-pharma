import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, User, MapPin, Phone, Hash, Loader2 } from "lucide-react";

export default function InquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ 
    name: "", 
    address: "", 
    phone: "", 
    postalCode: "" 
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const hasSubmitted = localStorage.getItem("animora_inquiry_submitted");
    if (!hasSubmitted) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 30000); // 30s as per requirement

      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.address || !formData.phone || !formData.postalCode) {
        alert("Please fill all required fields");
        return;
    }

    setIsSubmitting(true);

    // Prepare payload matching your Laravel Validator
    const payload = {
      name: formData.name,
      mobile: formData.phone, // Matches 'mobile' => 'required|digits:10'
      address: formData.address,
      pin: formData.postalCode, // Matches 'pin' => 'digits:6'
      // The other fields (company, email, category, etc.) are sent as null/empty 
      // since they are optional in your validator
      company: "",
      email: "",
      category: "Inquiry Modal",
      qty_budget: "",
      addition_dtl: "Automated inquiry from website modal"
    };

    try {
      const response = await fetch("https://admin.animoraprobiotic.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok || result.status) {
        // Save to LocalStorage for persistence across pages
        localStorage.setItem("animora_user_data", JSON.stringify(formData));
        localStorage.setItem("animora_inquiry_submitted", "true");
        
        setSubmitted(true);
        
        // Close modal after success
        setTimeout(() => {
          setIsOpen(false);
        }, 3000);
      } else {
        alert(result.message || "Submission failed. Please check your details.");
      }
    } catch (error) {
      console.error("API Error:", error);
      alert("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !isSubmitting && setIsOpen(false)}
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white w-full max-w-[480px] rounded-[32px] overflow-hidden shadow-2xl border border-slate-200"
          >
            <div className="bg-slate-900 p-8 text-center relative">
              {!isSubmitting && (
                <button 
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              )}
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-white p-2">
                <img src="/assets/logo.png" alt="Animora Logo" className="w-full h-full object-contain"/>
              </div>
              <h3 className="text-white font-display font-bold text-2xl tracking-tight">Expert Consultation</h3>
              <p className="text-emerald-400 text-[10px] uppercase tracking-[2px] font-black mt-2">Aquaculture Solutions</p>
            </div>

            <div className="p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-slate-500 text-sm text-center mb-6 font-medium">
                    Submit your details for a customized probiotic plan.
                  </p>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input 
                        required
                        disabled={isSubmitting}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-900 outline-none focus:border-emerald-500 transition-all font-bold disabled:opacity-50"
                        placeholder="Enter Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">Mobile Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                          required
                          disabled={isSubmitting}
                          type="tel"
                          maxLength={10}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-900 outline-none focus:border-emerald-500 transition-all font-bold disabled:opacity-50"
                          placeholder="Enter Mobile Number"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">Pin Code</label>
                      <div className="relative">
                        <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input 
                          required
                          disabled={isSubmitting}
                          maxLength={6}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-900 outline-none focus:border-emerald-500 transition-all font-bold disabled:opacity-50"
                          placeholder="Enter Pin Code"
                          value={formData.postalCode}
                          onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-700 uppercase tracking-widest ml-1">Farm Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-4 text-slate-400" size={16} />
                      <textarea 
                        required
                        disabled={isSubmitting}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-slate-900 outline-none focus:border-emerald-500 transition-all font-bold resize-none disabled:opacity-50"
                        placeholder="Tamluk, West Bengal"
                        rows={2}
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-emerald-600 text-white p-4 rounded-2xl font-display font-black text-xs uppercase tracking-widest shadow-xl shadow-emerald-900/20 flex items-center justify-center gap-3 group mt-2 transition-all hover:bg-emerald-700 disabled:bg-slate-300"
                  >
                    {isSubmitting ? (
                      <><Loader2 size={16} className="animate-spin" /> Processing...</>
                    ) : (
                      <><Send size={14} className="group-hover:translate-x-1 transition-transform" /> Send Inquiry</>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                >
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 border border-emerald-200">
                    ✓
                  </div>
                  <h4 className="font-display font-bold text-xl text-slate-900">Details Received</h4>
                  <p className="text-slate-500 font-medium text-sm mt-2">Thank you, {formData.name}. Our technical team will reach out to you shortly.</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}