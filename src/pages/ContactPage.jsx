import { useState } from "react";
import { motion } from "framer-motion";
import { scaleIn, slideLeft, slideRight } from "@/hooks/useMotionVariants";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";

const CONTACTS = [
  { icon: "📍", title: "Head Office", detail: "A4, Second Floor, Chottey, Lal Park, Basai Darapur, Ramesh Nagar, West Delhi, New Delhi, Delhi, India, 110015 " },
  { icon: "📞", title: "Sales Hotline", detail: "+91 8293426985\nMon–Sat: 9am – 6pm IST" },
  { icon: "✉️", title: "Email", detail: "animoraprobioticsupplement@gmail.com" },
];

const SUBJECTS = ["Product Inquiry", "Bulk / Distributor Order", "Technical Support", "Partnership / Franchise", "Other"];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("https://admin.animoraprobiotic.com/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          mobile: form.phone,
          email: form.email,
          subject: form.subject || "No Subject",
          message: form.message,
        }),
      });

      if (response.ok) {
        setSent(true);
      } else {
        alert("Something went wrong. Please try again later.");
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
      <div className="pt-[68px] min-h-[70vh] flex items-center justify-center bg-surface px-6">
        <motion.div variants={scaleIn} initial="hidden" animate="show"
          className="card p-8 md:p-14 max-w-[480px] w-full text-center">
          <div className="w-[72px] h-[72px] md:w-[88px] md:h-[88px] rounded-full flex items-center justify-center text-[36px] md:text-[48px] mx-auto mb-6"
            style={{ background: "#dcfce7" }}>✉️</div>
          <h2 className="font-display font-bold text-2xl md:text-[32px] text-forest-800 mb-3">Message Sent!</h2>
          <p className="text-muted text-sm md:text-base leading-[1.7]">
            We'll get back to you within 24 business hours. Thank you for reaching out to Probiotic & Supplement Formulation LLP.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-[68px] overflow-x-hidden">
      <PageHero
        eyebrow="Contact Us"
        title="Talk to Our Sales Team"
        subtitle="Reach out for bulk orders, custom formulations, dealer inquiries, or expert technical consultation."
      />

      {/* Main Content Section */}
      <section className="py-12 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-start">

          {/* Column 1: Contact info */}
          <Reveal variants={slideLeft}>
            <div className="space-y-8">
              <div>
                <h2 className="font-display font-bold text-2xl md:text-[28px] text-forest-800 mb-6">Contact Information</h2>
                <div className="space-y-6">
                  {CONTACTS.map((c, i) => (
                    <motion.div key={i} whileHover={{ x: 4 }} className="flex gap-4 md:gap-5">
                      <div className="w-12 h-12 md:w-[52px] md:h-[52px] rounded-lg flex items-center justify-center text-xl md:text-[24px] flex-shrink-0"
                        style={{ background: "var(--color-primary-100)" }}>
                        {c.icon}
                      </div>
                      <div className="pt-1">
                        <div className="font-display font-bold text-forest-800 mb-1 text-sm md:text-base">{c.title}</div>
                        <div className="text-muted text-xs md:text-sm leading-relaxed whitespace-pre-line">{c.detail}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Working Hours Box */}
              <div className="rounded-xl p-6 border border-primary-200 bg-gradient-to-br from-primary-50 to-primary-100/50">
                <div className="font-bold text-sm text-primary-700 mb-2 flex items-center gap-2">
                  <span>🕐</span> Working Hours
                </div>
                <div className="text-muted text-[13px] leading-relaxed space-y-1">
                  <p><strong>Monday – Saturday:</strong> 9:00 AM – 6:00 PM IST</p>
                  <p><strong>Sunday:</strong> Emergency Support Only</p>
                  <p className="text-primary-800 font-medium mt-1">+91 98765 43211</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Column 2: Contact form */}
          <Reveal variants={slideRight}>
            <div className="card p-6 md:p-10 shadow-sm">
              <h2 className="font-display font-bold text-xl md:text-[22px] text-forest-800 mb-8">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Responsive Row: Name & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="form-label text-sm font-medium">Name *</label>
                    <input className="form-input w-full" required name="name" value={form.name} 
                      onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Name" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="form-label text-sm font-medium">Phone</label>
                    <input className="form-input w-full" name="phone" value={form.phone} 
                      onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91..." />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="form-label text-sm font-medium">Email *</label>
                  <input className="form-input w-full" required type="email" name="email" value={form.email} 
                    onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                </div>

                <div className="space-y-1.5">
                  <label className="form-label text-sm font-medium">Subject</label>
                  <select className="form-select w-full" name="subject" value={form.subject} 
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                    <option value="">Select a topic...</option>
                    {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="form-label text-sm font-medium">Message *</label>
                  <textarea className="form-input form-textarea w-full" required name="message" value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5}
                    placeholder="How can we help you?" />
                </div>

                <div className="pt-2">
                  <motion.button 
                    type="submit" 
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.01 }} 
                    whileTap={{ scale: loading ? 1 : 0.99 }}
                    className={`btn btn-primary btn-lg w-full flex justify-center py-4 text-base font-semibold transition-all ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}>
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </span>
                    ) : "Send Message →"}
                  </motion.button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}