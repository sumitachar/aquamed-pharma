import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "@/hooks/useMotionVariants";
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ChevronDown, 
  Search, 
  Loader2, 
  MapPin,
  ClipboardList
} from "lucide-react";

export default function OrderTrack() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      const userData = localStorage.getItem("animora_user_data");
      const mobile = userData ? JSON.parse(userData)?.phone : null;

      if (!mobile) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`https://admin.animoraprobiotic.com/api/order-track?mobile=${mobile}`);
        const result = await response.json();
        if (result.success) {
          setOrders(result.orders);
        }
      } catch (error) {
        console.error("Tracking Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusStep = (status) => {
    const s = status?.toLowerCase();
    if (s === "pending") return 1;
    if (s === "processing") return 2;
    if (s === "shipped") return 3;
    if (s === "delivered") return 4;
    return 1;
  };

  if (loading) {
    return (
      <div className="pt-[120px] min-h-screen bg-white flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 text-emerald-600 animate-spin mb-4" />
        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Retrieving Order History...</p>
      </div>
    );
  }

  return (
    <div className="pt-[100px] pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-[900px] mx-auto px-6">
        
        <div className="mb-12">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-slate-900 tracking-tighter">
            Track <span className="text-emerald-600">Shipment</span>
          </h1>
          <p className="text-slate-500 text-xs font-black uppercase tracking-[2px] mt-2">
            Real-time Logistics Monitoring
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-[40px] p-16 text-center border border-slate-200 shadow-sm">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="text-slate-300" size={32} />
            </div>
            <h3 className="font-display font-bold text-2xl text-slate-900">No Orders Linked</h3>
            <p className="text-slate-500 max-w-xs mx-auto mt-2 text-sm">
              We couldn't find any active requisitions for your registered mobile number.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {orders.map((order) => (
              <motion.div 
                key={order.order_id}
                initial="initial" animate="animate" variants={fadeUp}
                className="bg-white rounded-[32px] border border-slate-200 overflow-hidden hover:border-emerald-200 transition-colors shadow-sm"
              >
                {/* ── CARD HEADER ── */}
                <div 
                  className="p-6 md:p-8 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
                  onClick={() => setExpandedOrder(expandedOrder === order.order_id ? null : order.order_id)}
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-emerald-500 shadow-lg">
                      <Package size={24} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-lg text-slate-900">Order #{order.order_id}</h4>
                      <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">
                        <Clock size={12} /> {order.created_at}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full md:w-auto gap-8">
                    <div className="text-left md:text-right">
                      <div className="text-2xl font-display font-black text-slate-900">₹{parseFloat(order.total_sale_price).toLocaleString()}</div>
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mt-1 ${
                        order.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>
                         {order.status}
                      </div>
                    </div>
                    <ChevronDown className={`text-slate-300 transition-transform ${expandedOrder === order.order_id ? 'rotate-180' : ''}`} />
                  </div>
                </div>

                {/* ── EXPANDED CONTENT ── */}
                <AnimatePresence>
                  {expandedOrder === order.order_id && (
                    <motion.div 
                      initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                      className="bg-slate-50/50 border-t border-slate-100"
                    >
                      <div className="p-6 md:p-10">
                        
                        {/* Status Timeline */}
                        <div className="relative flex justify-between items-center mb-12 px-4">
                           <div className="absolute top-4 left-0 w-full h-[2px] bg-slate-200 z-0" />
                           <div 
                             className="absolute top-4 left-0 h-[2px] bg-emerald-500 z-0 transition-all duration-700" 
                             style={{ width: `${(getStatusStep(order.status) - 1) * 33.33}%` }}
                           />
                           
                           {[
                             { label: 'Pending', icon: Clock },
                             { label: 'Processing', icon: ClipboardList },
                             { label: 'Shipped', icon: Truck },
                             { label: 'Delivered', icon: CheckCircle2 }
                           ].map((step, i) => {
                             const isCompleted = getStatusStep(order.status) > i;
                             const isCurrent = getStatusStep(order.status) === i + 1;
                             return (
                               <div key={i} className="relative z-10 flex flex-col items-center">
                                 <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all ${
                                   isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-200 text-slate-300'
                                 } ${isCurrent ? 'ring-4 ring-emerald-100' : ''}`}>
                                   <step.icon size={16} />
                                 </div>
                                 <span className={`text-[9px] font-black uppercase tracking-widest mt-3 ${isCompleted ? 'text-emerald-600' : 'text-slate-400'}`}>
                                   {step.label}
                                 </span>
                               </div>
                             );
                           })}
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-8">
                          <div className="bg-white p-5 rounded-2xl border border-slate-200">
                             <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Logistics Partner</span>
                             <span className="text-sm font-bold text-slate-900">{order.delivery_partner || "Awaiting Assignment"}</span>
                          </div>
                          <div className="bg-white p-5 rounded-2xl border border-slate-200">
                             <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Tracking ID (AWB)</span>
                             <span className="text-sm font-mono font-bold text-emerald-600">{order.delivery_partner_awb || "Not Generated"}</span>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="space-y-3">
                          <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-4">Consignment Breakdown</h5>
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
                                  <Package className="text-slate-300" size={20} />
                                </div>
                                <div>
                                  <div className="text-sm font-bold text-slate-900">{item.product_name}</div>
                                  <div className="text-[10px] font-bold text-emerald-600 uppercase">Unit Price: ₹{item.price}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-xs font-black text-slate-900">QTY: {item.qty}</div>
                                <div className="text-xs font-bold text-slate-400">₹{(item.price * item.qty).toLocaleString()}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}