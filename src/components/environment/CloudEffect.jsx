import { motion } from 'framer-motion'

/* Soft layered atmospheric storm clouds rendered with composited gradients.
   Subtle overcast depth — never blocks text or cards. */
export default function CloudEffect({ variant = 'monsoon' }) {
  const isMonsoon = variant === 'monsoon'

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      {/* Upper overcast canopy */}
      <div
        className="absolute -top-24 -left-[12%] h-[58vh] w-[124%]"
        style={{
          background: isMonsoon
            ? 'linear-gradient(180deg, rgba(64, 78, 78, 0.28) 0%, rgba(102, 118, 116, 0.14) 55%, transparent 100%)'
            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.36) 0%, rgba(196, 210, 224, 0.14) 55%, transparent 100%)',
        }}
      />

      {/* Slowly drifting cloud bank A */}
      <div
        className="cloud-layer-a absolute -top-16 -left-[15%] h-[52vh] w-[130%]"
        style={{
          background: isMonsoon
            ? 'radial-gradient(ellipse 38% 60% at 22% 28%, rgba(62, 74, 74, 0.26), transparent 72%), radial-gradient(ellipse 42% 55% at 64% 18%, rgba(78, 92, 92, 0.22), transparent 74%), radial-gradient(ellipse 34% 48% at 88% 36%, rgba(56, 68, 68, 0.2), transparent 70%)'
            : 'radial-gradient(ellipse 40% 56% at 26% 24%, rgba(255, 255, 255, 0.38), transparent 72%), radial-gradient(ellipse 44% 52% at 70% 22%, rgba(210, 222, 234, 0.3), transparent 74%)',
        }}
      />

      {/* Slowly drifting cloud bank B */}
      <div
        className="cloud-layer-b absolute top-6 -left-[15%] h-[48vh] w-[130%]"
        style={{
          background: isMonsoon
            ? 'radial-gradient(ellipse 36% 52% at 38% 30%, rgba(90, 106, 104, 0.18), transparent 74%), radial-gradient(ellipse 40% 54% at 80% 22%, rgba(60, 72, 72, 0.2), transparent 72%)'
            : 'radial-gradient(ellipse 36% 48% at 46% 28%, rgba(255, 255, 255, 0.3), transparent 74%), radial-gradient(ellipse 38% 50% at 14% 34%, rgba(190, 206, 220, 0.22), transparent 72%)',
        }}
      />
    </motion.div>
  )
}
