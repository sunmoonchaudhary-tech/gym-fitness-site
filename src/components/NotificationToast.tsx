import { motion, AnimatePresence } from 'motion/react';
import { Check, X, AlertCircle } from 'lucide-react';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface NotificationToastProps {
  toasts: Toast[];
  onClose: (id: string) => void;
}

export default function NotificationToast({ toasts, onClose }: NotificationToastProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
            className="pointer-events-auto bg-[#0a0a0a] border border-[#d4af37]/30 text-white rounded-none p-4 shadow-[0_8px_30px_rgb(0,0,0,0.8)] backdrop-blur-md flex items-start gap-3 w-full"
            id={`toast-${toast.id}`}
          >
            <div className="mt-0.5 shrink-0">
              {toast.type === 'success' && (
                <div className="bg-emerald-950/40 p-1 border border-emerald-500/40 rounded-none">
                  <Check className="h-4 w-4 text-emerald-400" />
                </div>
              )}
              {toast.type === 'error' && (
                <div className="bg-rose-950/40 p-1 border border-rose-500/40 rounded-none">
                  <X className="h-4 w-4 text-rose-400" />
                </div>
              )}
              {toast.type === 'info' && (
                <div className="bg-[#121212] p-1 border border-[#d4af37]/40 rounded-none">
                  <AlertCircle className="h-4 w-4 text-[#d4af37]" />
                </div>
              )}
            </div>

            <div className="flex-1">
              <p className="font-serif text-sm tracking-wide text-gray-100">{toast.message}</p>
            </div>

            <button
              onClick={() => onClose(toast.id)}
              className="text-gray-400 hover:text-[#d4af37] transition-colors shrink-0"
              aria-label="Close notification"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
