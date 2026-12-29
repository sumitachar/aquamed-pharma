import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { staggerContainer, fadeUp } from "@/hooks/useMotionVariants";
import PageHero from "@/components/shared/PageHero";
import ProductCard from "@/components/shared/ProductCard";
import { Loader2, Search, SlidersHorizontal, Beaker } from "lucide-react";

export default function ProductCatalog() {
  const { categorySlug } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("popular");

  // Constant for your admin domain
  const ADMIN_DOMAIN = "https://admin.animoraprobiotic.com";

  // 1. Fetch Products from API
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // Construct URL: if categorySlug exists, filter by it, else get all
        const url = categorySlug 
          ? `${ADMIN_DOMAIN}/api/products?category=${categorySlug}`
          : `${ADMIN_DOMAIN}/api/products`;
          
        const response = await fetch(url);
        const json = await response.json();
        
        if (json.status) {
          // Map through the products to construct the full image URL
          const formattedProducts = (json.data.data || []).map(product => {
            let fullImageUrl = null;
            
            if (product.media && product.media.length > 0) {
              // Clean the URL string (remove extra backslashes if present) and prepend domain
              const cleanPath = product.media[0].url.replace(/\\/g, '');
              fullImageUrl = `${ADMIN_DOMAIN}/${cleanPath}`;
              console.log(`Constructed image URL for product ${product.id}: ${fullImageUrl}`);  
            }

            return {
              ...product,
              // We pass this absolute URL to the ProductCard
              displayImage: fullImageUrl 
            };
          });

          setProducts(formattedProducts);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categorySlug]);

  // 2. Dynamic Hero Content
  const getHeaderInfo = () => {
    const titles = {
      "fishery-culture": {
        title: "Fishery Culture",
        subtitle: "Advanced grow-out solutions engineered for maximum biomass and aquatic health."
      },
      "agriculture-culture": {
        title: "Agriculture Solutions",
        subtitle: "Biotechnology driven formulations for soil enrichment and crop productivity."
      }
    };
    return titles[categorySlug] || {
      title: "Global Portfolio",
      subtitle: "Standardizing aquaculture health with GMP-certified medicines trusted worldwide."
    };
  };

  const header = getHeaderInfo();

  // 3. Client-side Search & Sort
  const filtered = products
    .filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.short_desc?.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "price-asc") return parseFloat(a.price) - parseFloat(b.price);
      if (sortBy === "price-desc") return parseFloat(b.price) - parseFloat(a.price);
      return 0; // Default popularity/relevance
    });

  return (
    <div className="pt-[68px] bg-white min-h-screen">
      <PageHero 
        eyebrow="Product Portfolio" 
        title={header.title} 
        subtitle={header.subtitle} 
      />

      <section className="py-12 px-7 bg-[#fbfcfd]">
        <div className="max-w-[1400px] mx-auto">
          
          {/* Search & Sort Bar */}
          <div className="bg-white border border-slate-100 rounded-[32px] p-4 mb-12 shadow-sm flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="relative w-full lg:max-w-[450px]">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-500 w-5 h-5" />
              <input
                className="w-full bg-slate-50 border-none rounded-2xl py-4 pl-14 pr-6 text-forest-900 placeholder:text-slate-400 outline-none font-medium focus:ring-2 focus:ring-primary-500/10 transition-all"
                placeholder={`Search in ${header.title}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-4 w-full lg:w-auto">
              <SlidersHorizontal className="text-slate-400 w-4 h-4 hidden sm:block" />
              <select
                className="flex-1 lg:w-[220px] bg-white border border-slate-100 rounded-2xl py-4 px-6 text-forest-800 font-bold text-sm outline-none cursor-pointer"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="popular">Most Relevant</option>
                <option value="price-asc">Price: Lowest First</option>
                <option value="price-desc">Price: Highest First</option>
              </select>
            </div>
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between mb-8 px-2">
            <div className="flex items-center gap-3">
              <div className="h-1 w-12 bg-accent rounded-full" />
              <span className="text-xs font-black text-forest-900 uppercase tracking-[2px]">
                {loading ? "Analyzing Database..." : `Showing ${filtered.length} Solutions`}
              </span>
            </div>
          </div>

          {/* Grid Content */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-[400px] bg-slate-100 animate-pulse rounded-[32px]" />
              ))}
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                variants={staggerContainer(0.06)}
                initial="hidden"
                animate="show"
              >
                {filtered.map((p) => (
                  <motion.div key={p.id} variants={fadeUp} layout>
                    {/* Note: In your ProductCard.jsx, make sure you use 
                        product.displayImage for the <img> src attribute.
                    */}
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Empty State */}
          {!loading && filtered.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-32">
              <Beaker className="w-16 h-16 mx-auto mb-6 text-slate-300" />
              <h3 className="font-display font-bold text-2xl text-forest-900 mb-2">No Formulations Found</h3>
              <p className="text-slate-500 text-sm max-w-xs mx-auto">We couldn't find any products in this category matching your criteria.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 px-7 bg-white border-t border-slate-50">
        <div className="max-w-[1000px] mx-auto bg-forest-950 rounded-[40px] p-8 md:p-12 relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <h3 className="text-white font-display font-bold text-2xl md:text-3xl mb-2">Custom Formulation?</h3>
                    <p className="text-white/60 text-sm">Consult with Animora's R&D team for specific aquatic health challenges.</p>
                </div>
                <button className="bg-accent text-forest-950 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest whitespace-nowrap hover:scale-105 transition-transform">
                    Talk to an Expert
                </button>
            </div>
        </div>
      </section>
    </div>
  );
}