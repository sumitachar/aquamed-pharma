import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { staggerContainer, fadeUp } from "@/hooks/useMotionVariants";
import BlogCard from "@/components/shared/BlogCard";
import Reveal from "@/components/ui/Reveal";

export default function BlogDetail() {
  const { id } = useParams(); // Using ID from the URL path
  const navigate = useNavigate();
  
  const [blog, setBlog] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  const baseUrl = "https://admin.animoraprobiotic.com/";
  console.log("Fetching details for blog ID:", id);

  useEffect(() => {
    const fetchBlogDetails = async () => {
      setLoading(true);
      try {
        // 1. Fetch main blog details
        const response = await fetch(`${baseUrl}api/blogs/${id}`);
        const json = await response.json();

        if (json.success) {
          setBlog(json.data);
          
          // 2. Fetch related blogs (using the general listing API)
          const relatedRes = await fetch(`${baseUrl}api/blogs`);
          const relatedJson = await relatedRes.json();
          if (relatedJson.success) {
            // Filter out current blog and take top 3
            const filtered = relatedJson.data.data
              .filter((b) => b.id.toString() !== id.toString())
              .slice(0, 3);
            setRelated(filtered);
          }
        }
      } catch (error) {
        console.error("Error fetching blog details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogDetails();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="pt-[68px] min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="pt-[100px] min-h-screen text-center bg-white">
        <h2 className="text-2xl font-bold text-forest-900">Blog post not found</h2>
        <button onClick={() => navigate("/blog")} className="mt-4 text-primary-600 font-bold">
          Return to Blog Hub
        </button>
      </div>
    );
  }

  const imageUrl = blog.img 
    ? (blog.img.startsWith('http') ? blog.img : `${baseUrl}${blog.img}`) 
    : "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200";

  return (
    <div className="pt-[68px] min-h-screen bg-white">
      {/* Immersive Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden bg-forest-900">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={imageUrl} 
            className="w-full h-full object-cover opacity-40"
            alt={blog.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-900/40 to-transparent" />
        </div>

        <motion.div 
          variants={staggerContainer(0.12)} 
          initial="hidden" 
          animate="show"
          className="relative z-10 max-w-[900px] mx-auto px-6 text-center"
        >
          <motion.div variants={fadeUp} className="mb-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500 text-white text-xs font-bold uppercase tracking-widest shadow-lg">
              {blog.category || "General"}
            </span>
          </motion.div>
          
          <motion.h1 
            variants={fadeUp} 
            className="font-display font-bold text-3xl md:text-5xl lg:text-6xl text-white mb-8 leading-[1.1]"
          >
            {blog.title}
          </motion.h1>

          <motion.div 
            variants={fadeUp} 
            className="flex items-center justify-center gap-3 md:gap-6 text-white/80 text-sm md:text-base flex-wrap font-medium"
          >
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-[10px]">
                {(blog.author || "A").charAt(0)}
              </span>
              <span>{blog.author || "Admin"}</span>
            </div>
            <span className="hidden md:inline opacity-30">|</span>
            <span>{blog.post_date}</span>
            <span className="hidden md:inline opacity-30">|</span>
            <span className="flex items-center gap-1">
              <span className="text-primary-400">⏱</span> {blog.duration || "5 min"} read
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* Article Content */}
      <section className="relative z-20 -mt-16 pb-20 px-4 md:px-6">
        <div className="max-w-[820px] mx-auto bg-white rounded-3xl p-6 md:p-12 lg:p-16 shadow-xl shadow-forest-900/5">
          
          <motion.button 
            initial={{ opacity: 0, x: -10 }} 
            animate={{ opacity: 1, x: 0 }}
            className="group mb-10 flex items-center gap-2 text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors" 
            onClick={() => navigate("/blog")}
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span> Back to Hub
          </motion.button>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2 }}
            className="rounded-2xl overflow-hidden mb-12 aspect-video shadow-2xl"
          >
             <img 
              src={imageUrl} 
              className="w-full h-full object-cover"
              alt="Article illustration"
            />
          </motion.div>

          <article className="prose prose-lg max-w-none">
            {/* Using dangerouslySetInnerHTML because blog content from CMS usually includes HTML tags */}
            <Reveal>
              <div 
                className="text-slate-700 leading-relaxed text-lg blog-content-wrapper"
                dangerouslySetInnerHTML={{ __html: blog.long_desc }}
              />
            </Reveal>
          </article>

          {/* Expert Call to Action */}
          <Reveal className="mt-16 rounded-2xl p-8 md:p-12 text-center overflow-hidden relative" 
            style={{ background: "linear-gradient(135deg, #064e3b 0%, #065f46 100%)" }}>
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="text-8xl font-display font-bold text-white">?</span>
            </div>
            <h3 className="relative z-10 font-display font-bold text-white mb-4 text-2xl md:text-3xl">Need Professional Guidance?</h3>
            <p className="relative z-10 text-emerald-50 mb-8 leading-relaxed max-w-[500px] mx-auto text-sm md:text-base">
              Our formulation experts and marine biologists are available for technical consultations regarding probiotic integration.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              className="relative z-10 btn bg-white text-forest-900 hover:bg-emerald-50 border-none px-8 py-4 font-bold rounded-full shadow-xl shadow-black/20" 
              onClick={() => navigate("/contact-sales")}
            >
              Consult with an Expert →
            </motion.button>
          </Reveal>
        </div>
      </section>

      {/* Related Articles Section */}
      <section className="py-20 px-4 md:px-6 bg-slate-50 border-t border-slate-100">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-display font-bold text-3xl text-forest-900 mb-2">Recommended Reading</h2>
              <p className="text-muted text-sm">Expand your knowledge with our latest research.</p>
            </div>
            <button onClick={() => navigate("/blog")} className="hidden md:block text-primary-600 font-bold hover:underline">
              View all insights
            </button>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={{ show: { transition: { staggerChildren: 0.08 } }, hidden: {} }}
            initial="hidden" 
            whileInView="show" 
            viewport={{ once: true }}
          >
            {related.length > 0 ? (
              related.map((b) => (
                <BlogCard key={b.id} blog={b} />
              ))
            ) : (
              <p className="col-span-full text-center text-muted py-10">Searching for related articles...</p>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}