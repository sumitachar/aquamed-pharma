import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeUp, slideLeft, slideRight, staggerContainer } from "@/hooks/useMotionVariants";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/ui/Reveal";

// const TEAM = [
//   { 
//     name: "Dibyendu Maity", 
//     role: "Founder & CEO", 
//     image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400", 
//     exp: "8 years of visionary leadership in veterinary pharmaceuticals and aquaculture innovation." 
//   },
//   { 
//     name: "Sumit Achar", 
//     role: "Assistant General Manager", 
//     image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400", 
//     exp: "18 years of deep-seated expertise in aquaculture research and operational management." 
//   },
// ];

const MILESTONES = [
  { yr: "2019", title: "The Inception", desc: "Launched with 12 fishery medicine products from a small facility in Delhi, West Bengal." },
  { yr: "2025", title: "GMP Certification", desc: "Received GMP certification from the CDSCO, setting a new standard for aquaculture pharma." },
  { yr: "2025", title: "Nationwide Expansion", desc: "Established a PAN India presence with a network of 200+ dedicated dealer partners." },
  { yr: "2026", title: "Infrastructural Milestone", desc: "Commissioned our 50,000 sq. ft. state-of-the-art manufacturing campus with ISO 9001:2015 certification." },
];

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="pt-[68px] bg-white">
      <PageHero
        eyebrow="Our Story"
        title="Pioneering Aquaculture Health Since 2001"
        subtitle="Two decades of science, service, and commitment to India's fish farming community."
      />

      {/* Mission & Vision Section */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <Reveal variants={slideLeft}>
            <div className="inline-block px-4 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-bold uppercase tracking-widest mb-6">
              Who We Are
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-forest-900 mb-8 leading-tight">
              More Than Medicine — Your Partner in Growth
            </h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                Animora Probiotic & Supplement Formulation LLP was founded with a singular vision: to bring pharmaceutical-grade healthcare to India's fish farming community.
              </p>
              <p>
                We bridge the gap between traditional farming and modern biotechnology. By combining rigorous scientific research with deep field expertise, we empower hatchery managers and farmers to achieve sustainable, high-yield results.
              </p>
            </div>
            <div className="mt-10">
              <motion.button 
                whileHover={{ scale: 1.05 }} 
                className="btn btn-primary px-10 py-4 rounded-full font-bold shadow-xl shadow-primary-900/10" 
                onClick={() => navigate("/contact-sales")}
              >
                Connect with Our Team →
              </motion.button>
            </div>
          </Reveal>

          <Reveal variants={slideRight} className="relative">
            <div className="grid grid-cols-2 gap-6">
              {[
                { n: "10+", l: "Years Experience", icon: "🏢" },
                { n: "GMP", l: "Certified Facility", icon: "🛡️" },
                { n: "100+", l: "Formulations", icon: "🧬" },
                { n: "PAN", l: "India Network", icon: "🇮🇳" }
              ].map((s, i) => (
                <div key={i} className="bg-slate-50 border border-slate-100 p-8 rounded-3xl text-center group hover:bg-white hover:shadow-2xl hover:shadow-forest-900/5 transition-all duration-300">
                  <div className="text-2xl mb-3 opacity-80">{s.icon}</div>
                  <div className="text-4xl font-display font-bold text-forest-900 group-hover:text-primary-600 transition-colors">{s.n}</div>
                  <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mt-2">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-slate-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1000px] mx-auto">
          <Reveal className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-forest-900">Our Journey & Milestones</h2>
            <div className="h-1.5 w-24 bg-primary-500 mx-auto mt-6 rounded-full" />
          </Reveal>
          
          <div className="relative border-l-2 border-slate-200 ml-6 md:ml-12 space-y-16">
            {MILESTONES.map((m, i) => (
              <Reveal key={i} delay={i * 0.1} className="relative pl-10 md:pl-16">
                {/* Timeline Dot */}
                <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-white border-4 border-primary-500 shadow-sm" />
                
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-12">
                  <span className="text-5xl font-display font-black text-slate-200 leading-none">
                    {m.yr}
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-forest-800 text-xl md:text-2xl mb-3">{m.title}</h4>
                    <p className="text-slate-500 leading-relaxed text-base md:text-lg">{m.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      {/* <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-[1240px] mx-auto">
          <Reveal className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-forest-900">Leadership & Expertise</h2>
            <p className="text-slate-500 mt-4 text-lg">Guided by the brightest minds in veterinary pharmaceutical science.</p>
          </Reveal>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer(0.1)} 
            initial="hidden" 
            whileInView="show" 
            viewport={{ once: true }}
          >
            {TEAM.map((t, i) => (
              <motion.div 
                key={i} 
                variants={fadeUp} 
                className="group flex flex-col justify-center items-center text-center bg-white"
              >
                <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden mb-6 shadow-lg grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h3 className="font-display font-bold text-xl text-forest-900 mb-1">{t.name}</h3>
                <div className="text-primary-600 text-xs font-black uppercase tracking-widest mb-4">{t.role}</div>
                <p className="text-slate-500 text-sm leading-relaxed px-4">{t.exp}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section> */}

      {/* Facilities CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-forest-900 relative overflow-hidden">
        {/* Background Image of Facility */}
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200" className="w-full h-full object-cover" alt="Lab" />
        </div>
        
        <div className="max-w-[1000px] mx-auto relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8">Manufacturing Excellence</h2>
          <p className="text-emerald-50/70 text-lg md:text-xl leading-relaxed mb-12">
            Our 50,000 sq. ft. campus in Delhi houses advanced R&D labs and high-speed production lines, ensuring every batch meets international safety benchmarks.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              className="btn bg-white text-forest-900 font-bold px-12 py-4 rounded-full"
              onClick={() => navigate("/services")}
            >
              Explore Our Services
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              className="btn border-2 border-white/20 text-white font-bold px-12 py-4 rounded-full hover:bg-white/10"
              onClick={() => navigate("/contact-sales")}
            >
              Request a Facility Tour
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
}