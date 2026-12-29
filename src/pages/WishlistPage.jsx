import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { Heart, ShoppingCart, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, add } = useCart();
  const navigate = useNavigate();

  const handleMoveToCart = (product) => {
    add(product, 1);
    toggleWishlist(product); // Remove from wishlist after adding to cart
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors mb-2 text-sm font-bold"
            >
              <ArrowLeft size={16} /> Back
            </button>
            <h1 className="text-3xl font-display font-black text-forest-900 flex items-center gap-3">
              My Wishlist <Heart className="text-rose-500 fill-rose-500" />
            </h1>
          </div>
          <p className="text-slate-500 font-medium">{wishlist.length} Items saved</p>
        </div>

        {wishlist.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[32px] p-12 text-center border border-slate-200 shadow-sm"
          >
            <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={40} className="text-rose-300" />
            </div>
            <h2 className="text-2xl font-bold text-forest-900 mb-2">Your wishlist is empty</h2>
            <p className="text-slate-500 mb-8 max-w-sm mx-auto">
              Save items you're interested in to keep track of them and find them easily later.
            </p>
            <button 
              onClick={() => navigate("/products")}
              className="btn btn-primary !rounded-2xl !px-8"
            >
              Explore Products
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {wishlist.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm hover:shadow-xl transition-all group"
                >
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 mb-4">
                    <img 
                      src={product.image || "/api/placeholder/400/400"} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button 
                      onClick={() => toggleWishlist(product)}
                      className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center text-rose-500 shadow-sm"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <h3 className="font-bold text-forest-900 mb-1">{product.name}</h3>
                  <p className="text-primary-600 font-black mb-4">₹{product.price}</p>

                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleMoveToCart(product)}
                      className="flex-1 bg-forest-900 text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-forest-800 transition-colors"
                    >
                      <ShoppingCart size={16} /> Add to Cart
                    </button>
                    <button 
                      onClick={() => navigate(`/product-details/${product.slug}`)}
                      className="w-12 h-12 bg-slate-100 text-forest-700 rounded-xl flex items-center justify-center hover:bg-slate-200 transition-colors"
                    >
                      <ShoppingBag size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}