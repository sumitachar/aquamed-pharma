import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/hooks/useMotionVariants";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";

const SERVICES = [
  { 
    title: "Custom Formulation",    
    desc: "Bespoke medicine development tailored to your specific aquaculture challenges and fish species requirements.",
    image: "/assets/webimage21.jpeg"
  },
  { 
    title: "Water Quality Testing",  
    desc: "Complete lab analysis of pond and hatchery water. Identify pathogens, pH imbalances, and dissolved oxygen within 24 hours.",
    image: "/assets/webimage15.jpg"
  },
  { 
    title: "Disease Diagnosis",      
    desc: "Expert identification of fish diseases with detailed photomicrograph reports and licensed veterinary treatment protocols.",
    image: "/assets/webimage16.jpg"
  },
  { 
    title: "Contract Manufacturing", 
    desc: "Third-party manufacturing for aquaculture brands. GMP-certified facility, full regulatory compliance, and private label options.",
    image: "/assets/webimage20.jpeg"
  },
  { 
    title: "Training & Workshops",  
    desc: "On-site and online training for fish farmers covering disease identification, medicine administration, and biosecurity.",
    image:"/assets/webimage19.jpeg"
  },
  { 
    title: "24/7 Expert Support",    
    desc: "Round-the-clock veterinary helpline for emergency aquaculture health consultations. Average response under 15 minutes.",
    image: "/assets/webimage18.jpeg"
  },
];

export default function ServicesPage() {
  const navigate = useNavigate();
  return (
    <div className="pt-[68px] bg-white">
      <PageHero
        eyebrow="Our Expertise"
        title="Comprehensive Aquaculture Health Solutions"
        subtitle="Beyond medicines — end-to-end support for fish farm health management, backed by decades of expertise."
      />

      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto">
          {/* Services Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer(0.1)} 
            initial="hidden" 
            whileInView="show" 
            viewport={{ once: true }}
          >
            {SERVICES.map((s, i) => (
              <motion.div 
                key={i} 
                variants={fadeUp} 
                className="group relative h-[420px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-default"
              >
                {/* Background Image Overlay */}
                <img 
                  src={s.image} 
                  alt={s.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-900/40 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="w-12 h-1 bg-primary-400 mb-4 rounded-full" />
                  <h3 className="font-display font-bold text-2xl text-white mb-3 tracking-tight">
                    {s.title}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {s.desc}
                  </p>
                  <button 
                    onClick={() => navigate("/contact-sales")}
                    className="text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:text-primary-300 transition-colors"
                  >
                    Inquire Now <span>→</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Workflow Section */}
          <div className="mt-32 pt-20 border-t border-slate-100">
            <div className="text-center mb-16">
              <span className="text-primary-600 font-bold uppercase tracking-widest text-xs">The Workflow</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-forest-900 mt-2">How We Support Your Farm</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              {[
                { n: "01", t: "In-Depth Consultation", d: "We analyze your pond biology and species health history to identify core issues." },
                { n: "02", t: "Scientific Formulation", d: "Our labs develop targeted probiotic or medicinal protocols specific to your site." },
                { n: "03", t: "Ongoing Monitoring", d: "Continuous support and water testing to ensure long-term productivity and health." }
              ].map((step, idx) => (
                <div key={idx} className="relative">
                  <span className="text-8xl font-display font-black text-slate-50 absolute -top-12 left-1/2 -translate-x-1/2 -z-10 select-none">
                    {step.n}
                  </span>
                  <h4 className="font-display font-bold text-xl text-forest-800 mb-3">{step.t}</h4>
                  <p className="text-muted text-sm leading-relaxed px-4">{step.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Banner */}
          <Reveal className="mt-32 rounded-[2rem] p-10 md:p-20 text-center relative overflow-hidden bg-forest-900 shadow-2xl">
            {/* Background Decorative Circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Partner With Our Veterinary Team</h2>
              <p className="text-emerald-50/70 text-lg md:text-xl max-w-[600px] mx-auto mb-10 leading-relaxed">
                Secure your farm's productivity with science-backed formulations and 24/7 technical oversight.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.button 
                  whileHover={{ scale: 1.05 }} 
                  whileTap={{ scale: 0.95 }}
                  className="btn bg-white text-forest-900 hover:bg-emerald-50 border-none px-10 py-4 font-bold rounded-full text-base w-full sm:w-auto" 
                  onClick={() => navigate("/contact-sales")}
                >
                  Book a Consultation
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }} 
                  whileTap={{ scale: 0.95 }}
                  className="btn border-2 border-white/20 text-white hover:bg-white/10 px-10 py-4 font-bold rounded-full text-base w-full sm:w-auto" 
                  onClick={() => navigate("/blog")}
                >
                  View Case Studies
                </motion.button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}