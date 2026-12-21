import { AnimatePresence, motion } from 'motion/react'
import { useToast } from './toast-store'

export function Toaster() {
  const message = useToast((s) => s.message)
  return (
    <div
      aria-live="polite"
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="glass rounded-md px-4 py-3 text-sm font-medium"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
