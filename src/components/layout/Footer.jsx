import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const FOOTER_LINKS = {
  Products: [
    { label: "All Products",       to: "/products" },
    { label: "Fishery Culture",    to: "/products/fishery" },
    { label: "Nursery & Hatchery", to: "/products/nursery-hatchery" },
  ],
  Company: [
    { label: "About Us",       to: "/about-us" },
    { label: "Services",       to: "/services" },
    { label: "Blog",           to: "/blog" },
    { label: "Request Quote",  to: "/request-quote" },
    { label: "Contact Sales",  to: "/contact-sales" },
  ],
};

const CONTACT_INFO = [
  { icon: "📍", text: "A4, Second Floor, Chottey Lal Park, Basai Darapur, New Delhi, India, 110015" },
  { icon: "📞", text: "+91 8293426985" },
  { icon: "✉️", text: "animoraprobioticsupplement@gmail.com" },
  { icon: "🕐", text: "Mon–Sat: 9am – 6pm IST" },
];

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer
      className="relative text-white px-7 pt-[80px] pb-8 overflow-hidden"
      style={{
        background: "linear-gradient(160deg, var(--color-forest-900) 0%, var(--color-forest-800) 100%)",
      }}
    >
      {/* Subtle Grid Pattern for Texture */}
      <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-[1300px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shadow-lg shadow-primary-900/40"
                style={{
                  background: "linear-gradient(135deg, var(--color-primary-500), var(--color-primary-700))",
                }}
              >
                <span className="font-display font-black text-white">A</span>
              </div>
              <div>
                <div className="font-display font-bold text-[22px] leading-none tracking-tight">Animora</div>
                <div className="text-[9px] font-black tracking-[1.5px] text-primary-400 uppercase mt-1">
                  Probiotic & Supplement
                </div>
              </div>
            </div>
            <p className="text-white/50 text-[14px] leading-relaxed mb-8 max-w-[280px]">
              India's leading manufacturer of aquaculture pharmaceuticals, driving sustainable fish farming through biotechnology since 2001.
            </p>
            
            {/* Social Links with Theme Styling */}
            <div className="flex gap-3">
              {["Fb", "Tw", "In", "Yt"].map((label, i) => (
                <motion.button
                  key={i}
                  whileHover={{ y: -3, backgroundColor: "var(--color-primary-600)", color: "white" }}
                  className="w-9 h-9 rounded-md flex items-center justify-center text-[11px] font-bold transition-colors"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.6)",
                  }}
                >
                  {label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Dynamic Link Groups */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-bold text-[14px] uppercase tracking-[2px] mb-7 text-primary-400">
                {title}
              </h4>
              <nav className="flex flex-col gap-3.5">
                {links.map((link) => (
                  <button
                    key={link.to}
                    onClick={() => { navigate(link.to); window.scrollTo(0, 0); }}
                    className="text-left text-[14px] text-white/50 hover:text-white hover:translate-x-1 transition-all duration-200"
                    style={{ background: "none", border: "none", cursor: "pointer" }}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>
          ))}

          {/* Contact Details */}
          <div>
            <h4 className="font-display font-bold text-[14px] uppercase tracking-[2px] mb-7 text-primary-400">
              Get In Touch
            </h4>
            <div className="flex flex-col gap-4">
              {CONTACT_INFO.map((info, idx) => (
                <div key={idx} className="flex gap-3 items-start group">
                  <span className="text-primary-500 opacity-70 group-hover:opacity-100 transition-opacity">
                    {info.icon}
                  </span>
                  <p className="text-[13.5px] text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                    {info.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legal & Certification Bar */}
        <div
          className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <p className="text-[12px] font-medium text-white/20 tracking-wide text-center md:text-left">
            © 2026 ANIMORA PROBIOTIC & SUPPLEMENT FORMULATION LLP. 
            <span className="hidden md:inline ml-2">|</span> 
            <span className="block md:inline md:ml-2">Udyam-DL-08-0056422</span>
          </p>
          <div className="flex items-center gap-4">
            <span className="badge badge-white !text-[10px] !bg-white/5 opacity-50">GMP CERTIFIED</span>
            <span className="badge badge-white !text-[10px] !bg-white/5 opacity-50">ISO 9001:2015</span>
          </div>
        </div>
      </div>
    </footer>
  );
}