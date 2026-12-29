import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { fadeUp, scaleIn, staggerContainer } from "@/hooks/useMotionVariants";
import ProductCard from "@/components/shared/ProductCard";
import BlogCard from "@/components/shared/BlogCard";
import Reveal from "@/components/ui/Reveal";

export default function HomePage() {
  const navigate = useNavigate();
  const [heroIndex, setHeroIndex] = useState(0);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);

  // API State
  const [products, setProducts] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [testimonials, setTestimonials] = useState([]); // New state for API comments
  const [homeContent, setHomeContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [heroMedia, setHeroMedia] = useState([]);

  const baseUrl = "https://admin.animoraprobiotic.com/";

  // Static Content
  const FEATURES = [
    {
      image: "/assets/webimage7.jpg",
      title: "GMP Certified",
      desc: "All products manufactured under strict Good Manufacturing Practice guidelines certified by the Govt. of India.",
    },
    {
      image: "/assets/webimage16.jpg",
      title: "R&D Driven",
      desc: "In-house biotechnology research team continuously developing next-generation aquaculture health solutions.",
    },
    {
      image: "/assets/webimage4.jpg",
      title: "Eco-Friendly",
      desc: "Bio-compatible formulations engineered to minimise environmental impact in sensitive aquatic ecosystems.",
    },
    {
      image: "/assets/webimage17.jpg",
      title: "PAN India",
      desc: "Reliable cold-chain supply network reaching fish farmers across all 28 states and union territories.",
    },
  ];

  // Hero Carousel Timer
  useEffect(() => {
    if (heroMedia.length > 0) {
      const timer = setInterval(() => {
        setHeroIndex((prev) => (prev + 1) % heroMedia.length);
      }, 6000);
      return () => clearInterval(timer);
    }
  }, [heroMedia]);

  // Combined Fetch Effect with AbortController to fix 429 Error
  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchData = async () => {
      setLoading(true);
      try {
        // 1. Fetch Home Content
        const homeRes = await fetch(`${baseUrl}api/home-content`, { signal });
        const homeJson = await homeRes.json();

        if (homeJson.success) {
          const data = homeJson.data;
          setHomeContent(data);

          const apiImages = [];
          for (let i = 1; i <= 6; i++) {
            const imgKey = `img${i}`;
            if (data[imgKey]) {
              apiImages.push({ url: `${baseUrl}${data[imgKey]}` });
            }
          }
          setHeroMedia(apiImages);
        }

        // 2. Fetch Featured Products
        const prodRes = await fetch(`${baseUrl}api/products?best_selling=1`, { signal });
        const prodJson = await prodRes.json();
        if (prodJson.status || prodJson.success) {
          setProducts(prodJson.data.data.slice(0, 4));
        }

        // 3. Fetch Latest Blogs
        const blogRes = await fetch(`${baseUrl}api/blogs`, { signal });
        const blogJson = await blogRes.json();
        if (blogJson.success) {
          setBlogs(blogJson.data.data.slice(0, 3));
        }

        // 4. Fetch Testimonials (Comments API)
        const commentRes = await fetch(`${baseUrl}api/comments`, { signal });
        const commentJson = await commentRes.json();
        if (commentJson.success) {
          setTestimonials(commentJson.comments.slice(0, 3));
        }
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error("Error fetching homepage data:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    return () => controller.abort(); // Cleanup on unmount
  }, []);

  const dynamicStats = [
    { n: homeContent?.exp || "10+", l: "Years of Excellence", icon: "🏆" },
    {
      n: homeContent?.product_count || "100+",
      l: "Products Formulated",
      icon: "🧬",
    },
    {
      n: homeContent?.farmar_count || "700+",
      l: "Happy Fish Farmers",
      icon: "🤝",
    },
    { n: homeContent?.state_cover || "28", l: "States Covered", icon: "🇮🇳" },
  ];

  return (
    <div className="relative bg-white">
      {/* ════ HERO WITH DYNAMIC CAROUSEL ════ */}
      <section className="page-hero min-h-screen flex items-center relative overflow-hidden pt-[68px] bg-forest-950">
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            {heroMedia.length > 0 ? (
              <motion.div
                key={heroIndex}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 0.35, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                style={{ y: heroY }}
                className="absolute inset-0"
              >
                <img
                  src={heroMedia[heroIndex].url}
                  className="w-full h-full object-cover"
                  alt={`Aquaculture Slide ${heroIndex + 1}`}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/60 to-transparent" />
              </motion.div>
            ) : (
              <div className="absolute inset-0 bg-forest-950" />
            )}
          </AnimatePresence>
        </div>

        <div className="absolute inset-0 grid-pattern pointer-events-none opacity-20" />

        {heroMedia.length > 1 && (
          <div className="absolute left-8 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-4">
            {heroMedia.map((_, i) => (
              <button
                key={i}
                onClick={() => setHeroIndex(i)}
                className="group py-2 outline-none"
              >
                <div
                  className={`h-12 w-[2px] transition-all duration-500 ${heroIndex === i ? "bg-accent" : "bg-white/20 group-hover:bg-white/40"}`}
                />
              </button>
            ))}
          </div>
        )}

        <div className="max-w-[1300px] mx-auto px-7 py-20 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            animate="show"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 border border-primary-500/30 bg-primary-500/10 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-primary-300 text-[12px] font-bold uppercase tracking-[2px]">
                ISO 9001:2015 · GMP Certified Manufacturer
              </span>
            </motion.div>
            <div className="relative inline-block">
              <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-none">
                <span className="text-white">Low </span>
                <span className="relative inline-block">
                  <span className="text-white">budget</span>
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="absolute -bottom-1 left-0 h-[2px] bg-white/30"
                  />
                </span>
                <span className="mx-2 text-accent/50">/</span>
                <span className="relative">
                  <span className="text-accent italic drop-shadow-[0_0_15px_rgba(251,191,36,0.4)]">
                    Big profit
                  </span>
                  <div className="absolute -top-2 -right-3 w-2 h-2 border-t-2 border-r-2 border-accent/60" />
                </span>
              </h3>
            </div>
            <motion.h1
              variants={fadeUp}
              className="text-[clamp(32px,5.5vw,72px)] font-display font-bold text-white leading-[1.05] mb-8"
            >
              {homeContent?.heading?.split(",")[0] || "Healing Waters,"}
              <br />
              <span className="text-accent">
                {homeContent?.heading?.split(",")[1] || "Healthy Harvests"}
              </span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-[550px]"
            >
              {homeContent?.title ||
                "India's leading manufacturer of aquaculture pharmaceuticals."}
            </motion.p>
            <motion.div variants={fadeUp} className="flex gap-4 flex-wrap">
              <button
                className="bg-white text-forest-950 px-10 py-4 rounded-xl font-bold transition-transform hover:scale-105"
                onClick={() => navigate("/products")}
              >
                Explore Products →
              </button>
              <button
                className="border border-white/30 text-white hover:bg-white/10 px-10 py-4 rounded-xl transition-transform hover:scale-105"
                onClick={() => navigate("/request-quote")}
              >
                Request Quote
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-4 md:gap-6"
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="show"
          >
            {dynamicStats.map((s, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                className="text-center p-8 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 transition-all"
              >
                <div className="text-3xl mb-3">{s.icon}</div>
                <div className="text-[42px] font-display font-bold text-white leading-none mb-2">
                  {s.n}
                </div>
                <div className="text-primary-300 text-[11px] font-bold uppercase tracking-widest">
                  {s.l}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
          <svg viewBox="0 0 1440 72" className="w-full h-auto fill-white">
            <path d="M0 72L1440 72L1440 32C1200 72 960 0 720 32C480 72 240 0 0 32L0 72Z" />
          </svg>
        </div>
      </section>

      {/* ════ FEATURES ════ */}
      <section className="py-24 px-7 bg-slate-50">
        <div className="max-w-[1300px] mx-auto">
          <Reveal className="text-center mb-16">
            <div className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4">
              Why Choose Animora
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-forest-800 mt-4">
              Built for Aquaculture Excellence
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="bg-white group overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={f.image}
                    alt={f.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-display font-bold text-xl text-forest-800 mb-3">
                    {f.title}
                  </h3>
                  <p className="text-muted text-[14px]">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ FEATURED PRODUCTS ════ */}
      <section className="py-24 px-7 bg-white">
        <div className="max-w-[1300px] mx-auto">
          <Reveal className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <div className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4">
                Our Products
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-forest-800 mt-4">
                Best-Selling Medicines
              </h2>
            </div>
            <button
              className="border border-primary-200 text-primary-700 px-6 py-2 rounded-full font-bold hover:bg-primary-50 transition-all"
              onClick={() => navigate("/products")}
            >
              View All Products →
            </button>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              [1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-[350px] bg-slate-100 animate-pulse rounded-2xl"
                />
              ))
            ) : products.length > 0 ? (
              products.map((p) => <ProductCard key={p.id} product={p} />)
            ) : (
              <div className="col-span-full text-center py-10 text-muted italic">
                Featured products loading...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ════ CTA SECTION ════ */}
      <section className="py-20 px-7 bg-white">
        <div className="max-w-[1250px] mx-auto">
          <div className="relative rounded-[32px] overflow-hidden bg-[#05110d] shadow-2xl">
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1524594152303-9fd13543fe6e?q=80&w=2000"
                className="w-full h-full object-cover opacity-30 grayscale"
                alt="Research"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#05110d] via-[#05110d]/90 to-transparent" />
            </div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-8 md:p-16 flex flex-col justify-center">
                <Reveal>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-[10px] font-black uppercase tracking-[3px] mb-8">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    B2B Support Active
                  </div>
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-[1.15]">
                    Precision Health for <br />
                    <span className="text-accent">Your Aquaculture</span>
                  </h2>
                  <p className="text-slate-400 text-base md:text-lg mb-10 max-w-[480px]">
                    Customized formulations for shrimp and fish farming. Join
                    15,000+ farmers optimizing harvest.
                  </p>
                  <button
                    className="bg-accent text-forest-950 px-10 py-4 rounded-xl font-bold uppercase tracking-wider transition-transform hover:scale-105 shadow-xl shadow-accent/10"
                    onClick={() => navigate("/contact-sales")}
                  >
                    Talk to an Expert
                  </button>
                </Reveal>
              </div>
              <div className="lg:col-span-5 bg-white/[0.03] backdrop-blur-2xl border-l border-white/10 p-8 md:p-16 flex flex-col justify-center gap-10">
                {[
                  { label: "Farmers Reach", val: "15,000+", icon: "🤝" },
                  { label: "Lab Tested", val: "GMP Certified", icon: "🔬" },
                  { label: "States Covered", val: "28 States", icon: "🇮🇳" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-6 group">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl transition-transform group-hover:scale-110">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xl font-display font-bold text-white">
                        {item.val}
                      </div>
                      <div className="text-[10px] font-black text-primary-400 uppercase tracking-[2px]">
                        {item.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════ TESTIMONIALS (API DYNAMIC) ════ */}
      <section className="py-24 px-7 bg-slate-50">
        <div className="max-w-[1240px] mx-auto">
          <Reveal className="text-center mb-16">
            <div className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4">
              Social Proof
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-forest-800 mt-4">
              Trusted by Farmers Across India
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map((n) => (
                <div key={n} className="h-[250px] bg-white rounded-3xl animate-pulse" />
              ))
            ) : testimonials.length > 0 ? (
              testimonials.map((t, i) => (
                <div
                  key={i}
                  className="p-10 bg-white rounded-3xl shadow-sm hover:shadow-md transition-all hover:-translate-y-2"
                >
                  <div className="flex text-amber-400 mb-6 text-xl">
                    {"★".repeat(t.rating)}
                    {"☆".repeat(5 - t.rating)}
                  </div>
                  <p className="text-slate-600 italic mb-10 text-[15px] leading-relaxed line-clamp-4">
                    "{t.comment}"
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold uppercase">
                      {t.created_by?.name?.charAt(0) || "U"}
                    </div>
                    <div>
                      <div className="font-display font-bold text-forest-800">
                        {t.created_by?.name || "Verified Farmer"}
                      </div>
                      <div className="text-[11px] text-primary-600 font-bold uppercase tracking-widest">
                        📍 {t.latest_order?.city || "India"}, {t.latest_order?.state || ""}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-10 text-muted italic">
                No reviews yet. Be the first to share your harvest story!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ════ LATEST RESEARCH ════ */}
      <section className="py-24 px-7 bg-white pb-32">
        <div className="max-w-[1300px] mx-auto">
          <Reveal className="flex justify-between items-end mb-16 gap-6">
            <div>
              <div className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-4">
                Knowledge Hub
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-forest-800 mt-4">
                Latest Research
              </h2>
            </div>
            <button
              className="text-primary-600 font-bold hover:underline transition-all"
              onClick={() => navigate("/blog")}
            >
              Visit Blog →
            </button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-[400px] bg-slate-50 animate-pulse rounded-2xl border border-slate-100"
                />
              ))
            ) : blogs.length > 0 ? (
              blogs.map((b) => <BlogCard key={b.id} blog={b} />)
            ) : (
              <div className="col-span-full text-center py-10">
                <p className="text-muted italic">
                  New research articles are being prepared. Check back soon!
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}