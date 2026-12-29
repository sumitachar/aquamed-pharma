import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { fadeUp } from "@/hooks/useMotionVariants";
import { Calendar, User, ArrowRight } from "lucide-react";

export default function BlogCard({ blog }) {
  const navigate = useNavigate();
  const baseUrl = "https://admin.animoraprobiotic.com/";

  // ডেইট ফরম্যাট করার জন্য
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);

  };
console.log("blgimg",blog);
  return (
    <motion.div
      variants={fadeUp}
      className="group bg-white rounded-[24px] overflow-hidden border border-slate-100 hover:border-primary-100 hover:shadow-2xl hover:shadow-primary-900/5 transition-all duration-500 flex flex-col h-full"
    >
      {/* ইমেজ সেকশন */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={blog.img ? `${baseUrl}${blog?.img}` : "/assets/placeholder-blog.jpg"}
          alt={blog.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-primary-700 text-[10px] font-black uppercase tracking-[2px] px-3 py-1.5 rounded-lg shadow-sm">
            {blog.category?.name || "Research"}
          </span>
        </div>
      </div>

      {/* কন্টেন্ট সেকশন */}
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-4 mb-4 text-slate-400 text-xs font-medium">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-primary-500" />
            {formatDate(blog.created_at)}
          </div>
          <div className="flex items-center gap-1.5">
            <User size={14} className="text-primary-500" />
            Animora Team
          </div>
        </div>

        <h3 className="text-xl font-display font-bold text-slate-800 mb-4 group-hover:text-primary-600 transition-colors line-clamp-2">
          {blog.title}
        </h3>

        <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-3">
          {blog.short_description || "Explore our latest insights into aquaculture probiotics and water management for a better harvest."}
        </p>

        <div className="mt-auto">
          <button
            onClick={() => navigate(`/blog/${blog.id}`)}
            className="inline-flex items-center gap-2 text-primary-600 font-bold text-sm group/btn"
          >
            Read Article
            <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}