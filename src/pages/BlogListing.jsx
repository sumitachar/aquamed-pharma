import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { staggerContainer } from "@/hooks/useMotionVariants";
import PageHero from "@/components/shared/PageHero";
import BlogCard from "@/components/shared/BlogCard";

export default function BlogListing() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const response = await fetch("https://admin.animoraprobiotic.com/api/blogs");
        const json = await response.json();
        
        if (json.success) {
          // Your API returns the array inside data.data due to pagination
          setBlogs(json.data.data);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="pt-[68px] min-h-screen bg-surface">
      <PageHero
        eyebrow="Knowledge Hub"
        title="Aquaculture Insights & Research"
        subtitle="Expert articles, research summaries, and practical guides for fish farmers and hatchery managers."
      />

      {/* Main Grid Section */}
      <section className="py-12 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto">
          
          {/* Header for the grid to add context */}
          <div className="mb-10 md:mb-14">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-forest-900">
              Latest Publications
            </h2>
            <div className="h-1 w-20 bg-primary-500 mt-4 rounded-full" />
          </div>

          {loading ? (
            /* Loading Skeleton State */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-[450px] bg-white rounded-2xl animate-pulse border border-slate-100" />
              ))}
            </div>
          ) : (
            <>
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
                variants={staggerContainer(0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
              >
                {blogs.map((b) => (
                  <BlogCard key={b.id} blog={b} />
                ))}
              </motion.div>
              
              {/* Empty State */}
              {blogs.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-muted text-lg">New insights coming soon. Stay tuned!</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}