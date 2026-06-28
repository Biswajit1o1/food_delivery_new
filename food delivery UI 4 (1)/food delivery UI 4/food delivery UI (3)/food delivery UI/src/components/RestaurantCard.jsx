import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock } from 'lucide-react';

export default function RestaurantCard({ restaurant }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
      className="group bg-white dark:bg-dark-card rounded-[40px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(252,128,25,0.12)] transition-all duration-500 border border-gray-100 dark:border-slate-800/50"
    >
      <Link to={`/restaurant/${restaurant.id}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <motion.img 
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            src={restaurant.image} 
            alt={restaurant.name} 
            className="w-full h-full object-cover transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
          
          {/* Offer Badge */}
          <div className="absolute top-5 left-5">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="bg-brand-orange text-white px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-brand-orange/40 backdrop-blur-sm border border-white/20"
            >
              60% OFF UPTO ₹120
            </motion.div>
          </div>

          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-brand-green px-3.5 py-1.5 rounded-xl flex items-center gap-2 shadow-xl border border-white/10">
                <Star size={14} className="text-white fill-white" />
                <span className="text-xs font-black text-white tracking-tighter">{restaurant.rating}</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-xl flex items-center gap-2 border border-white/20 shadow-xl">
                <Clock size={14} className="text-white" />
                <span className="text-[10px] font-black text-white tracking-widest uppercase">{restaurant.deliveryTime}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-8">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-brand-orange transition-colors line-clamp-1 tracking-tight leading-tight">
              {restaurant.name}
            </h3>
          </div>
          <p className="text-sm font-bold text-gray-400 dark:text-slate-500 line-clamp-1 mb-6 italic tracking-tight">
            {restaurant.cuisine || "Multi-cuisine, Fast Food, Desserts"}
          </p>
          
          <div className="pt-6 border-t border-gray-50 dark:border-slate-800/50 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-green relative">
                <div className="absolute inset-0 bg-brand-green rounded-full animate-ping opacity-40" />
              </div>
              <span className="text-[10px] font-black text-brand-green uppercase tracking-[0.2em]">
                Free Delivery
              </span>
            </div>
            <span className="text-[10px] font-black text-gray-400 dark:text-slate-600 uppercase tracking-[0.2em]">
              ₹200 FOR TWO
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
