import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="pt-[68px] min-h-[85vh] flex items-center justify-center text-center flex-col gap-5 bg-surface px-7">
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="text-[96px]"
      >
        🐠
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="font-display font-bold text-[80px] leading-none"
        style={{ color: "var(--color-primary-200)" }}
      >
        404
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="font-display font-bold text-[26px] text-forest-800"
      >
        Page Not Found
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="text-muted text-[17px] max-w-[440px] leading-[1.7]"
      >
        Looks like this page swam away! Let's get you back to safer waters.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        whileHover={{ scale: 1.04 }}
        className="btn btn-primary btn-lg"
        onClick={() => navigate("/")}
      >
        Go Home →
      </motion.button>
    </div>
  );
}
