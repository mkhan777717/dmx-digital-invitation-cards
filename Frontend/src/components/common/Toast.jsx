import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export function Toast({
  message,
  type = "success", // success, error, info
  onClose,
  duration = 5000,
}) {
  useEffect(() => {
    if (duration > 0 && onClose) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const typeStyles = {
    success: {
      border: "border-emerald-500/30",
      bg: "bg-emerald-950/20 backdrop-blur-md",
      icon: <CheckCircle2 size={16} className="text-emerald-400" />,
    },
    error: {
      border: "border-rose-500/30",
      bg: "bg-rose-950/20 backdrop-blur-md",
      icon: <AlertCircle size={16} className="text-rose-400" />,
    },
    info: {
      border: "border-gold/30",
      bg: "bg-white/[0.02] backdrop-blur-md",
      icon: <Info size={16} className="text-gold" />,
    },
  };

  const currentStyle = typeStyles[type] || typeStyles.info;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      className={`fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-80 z-50 flex items-start gap-3 rounded-2xl border p-4 shadow-2xl ${currentStyle.border} ${currentStyle.bg}`}
    >
      <div className="mt-0.5">{currentStyle.icon}</div>
      <div className="flex-1 text-xs text-foreground/80 leading-relaxed font-sans pr-4">
        {message}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-foreground/40 hover:text-foreground/80 transition p-0.5"
        >
          <X size={12} />
        </button>
      )}
    </motion.div>
  );
}
export default Toast;
