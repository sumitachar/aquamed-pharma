import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { scaleIn } from "@/hooks/useMotionVariants";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";

// Updated INIT to match the internal state logic
const INIT = { 
  name: "", 
  company: "", 
  email: "", 
  phone: "", 
  products: "", 
  qty: "", 
  message: "" 
};

export default function InquiryCart() {
  const navigate = useNavigate();
  const [form, setForm] = useState(INIT);
  const [loading, setLoading] = useState(false); // Added loading state
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Mapping frontend fields to the Laravel Validator keys
      const payload = {
        name: form.name,
        mobile: form.phone,           // matches 'mobile' => 'digits:10'
        company: form.company,        // matches 'company'
        email: form.email,            // matches 'email'
        category: form.products,      // matches 'category'
        qty_budget: form.qty,         // matches 'qty_budget'
        addition_dtl: form.message    // matches 'addition_dtl'
      };

      const response = await fetch("https://admin.animoraprobiotic.com/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSent(true);
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Validation failed. Please check your input.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="pt-[68px] min-h-[80vh] flex items-center justify-center bg-surface">
        <motion.div variants={scaleIn} initial="hidden" animate="show" className="card p-14 max-w-[480px] w-full text-center mx-6">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }}
            className="w-[88px] h-[88px] rounded-full flex items-center justify-center text-[48px] mx-auto mb-6"
            style={{ background: "#dcfce7" }}>📩</motion.div>
          <h2 className="font-display font-bold text-[32px] text-forest-800 mb-3">Quote Request Sent!</h2>
          <p className="text-muted text-base mb-7 leading-[1.7]">
            Our sales team will contact you within 24 hours with a customised bulk pricing quote.
          </p>
          <motion.button whileHover={{ scale: 1.04 }} className="btn btn-primary btn-lg w-full justify-center" onClick={() => navigate("/")}>
            Back to Home
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-[68px]">
      <PageHero
        eyebrow="Get a Quote"
        title="Request Bulk Pricing"
        subtitle="Fill out the form and our sales team will respond with competitive bulk pricing within 24 hours."
      />

      <section className="py-16 px-7 bg-surface">
        <div className="max-w-[740px] mx-auto">
          <Reveal>
            <div className="card p-12">
              <h2 className="font-display font-bold text-[26px] text-forest-800 mb-8">Your Requirements</h2>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="form-label">Full Name *</label>
                    <input className="form-input" required name="name" value={form.name} onChange={handleChange} placeholder="Your Name" />
                  </div>
                  <div>
                    <label className="form-label">Company / Farm</label>
                    <input className="form-input" name="company" value={form.company} onChange={handleChange} placeholder="ABC Fish Farm" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="form-label">Email</label>
                    <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className="form-label">Phone (10 Digits) *</label>
                    <input className="form-input" required type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" />
                  </div>
                </div>

                <div className="mb-5">
                  <label className="form-label">Product Category</label>
                  <select className="form-select" name="products" value={form.products} onChange={handleChange}>
                    <option value="">Select category...</option>
                    {["Fishery Culture Products", "Nursery & Hatchery Products", "Water Treatment Solutions", "Vitamin & Mineral Supplements", "Multiple / Custom Order"].map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-5">
                  <label className="form-label">Estimated Quantity / Monthly Budget</label>
                  <input className="form-input" name="qty" value={form.qty} onChange={handleChange} placeholder="e.g., 100 units / ₹1,00,000 monthly" />
                </div>

                <div className="mb-8">
                  <label className="form-label">Additional Details</label>
                  <textarea className="form-input form-textarea" name="message" value={form.message} onChange={handleChange} rows={4}
                    placeholder="Describe your farm size, fish species, current challenges, specific requirements..." />
                </div>

                <motion.button 
                  type="submit" 
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.03 }} 
                  whileTap={{ scale: loading ? 1 : 0.97 }}
                  className={`btn btn-primary btn-lg w-full justify-center ${loading ? 'opacity-70' : ''}`}>
                  {loading ? "Sending Request..." : "Submit Quote Request →"}
                </motion.button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}