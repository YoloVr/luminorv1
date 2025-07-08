"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Diamond, Sparkles, Crown } from "lucide-react"

interface CinematicLoaderProps {
  onComplete: () => void
}

export function CinematicLoader({ onComplete }: CinematicLoaderProps) {
  const [progress, setProgress] = useState(0)
  const [currentPhase, setCurrentPhase] = useState(0)
  const [showLogo, setShowLogo] = useState(false)
  const [showTagline, setShowTagline] = useState(false)
  const [showProgress, setShowProgress] = useState(false)

  const phases = [
    "Forging Excellence...",
    "Crafting Perfection...",
    "Polishing Brilliance...",
    "Awakening Luxury...",
    "Unleashing Aura...",
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 1

        // Phase transitions
        if (newProgress === 15) setShowLogo(true)
        if (newProgress === 25) setShowProgress(true)
        if (newProgress === 40) setShowTagline(true)

        // Phase changes
        if (newProgress === 20) setCurrentPhase(1)
        if (newProgress === 40) setCurrentPhase(2)
        if (newProgress === 60) setCurrentPhase(3)
        if (newProgress === 80) setCurrentPhase(4)

        if (newProgress >= 100) {
          clearInterval(timer)
          setTimeout(onComplete, 1000)
          return 100
        }

        return newProgress
      })
    }, 50)

    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-[9999] bg-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"
          animate={{
            background: [
              "linear-gradient(45deg, #000000, #1a1a1a, #000000)",
              "linear-gradient(135deg, #000000, #2a2a2a, #1a1a1a)",
              "linear-gradient(225deg, #1a1a1a, #000000, #2a2a2a)",
              "linear-gradient(315deg, #000000, #1a1a1a, #000000)",
            ],
          }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
        />

        {/* Floating Particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-amber-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Geometric Shapes */}
        <div className="absolute inset-0">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute border border-amber-400/20 rounded-full"
              style={{
                width: `${200 + i * 100}px`,
                height: `${200 + i * 100}px`,
                left: "50%",
                top: "50%",
                marginLeft: `${-100 - i * 50}px`,
                marginTop: `${-100 - i * 50}px`,
              }}
              animate={{
                rotate: 360,
                scale: [1, 1.1, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {/* Light Rays */}
        <div className="absolute inset-0 flex items-center justify-center">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-px h-96 bg-gradient-to-t from-transparent via-amber-400/30 to-transparent"
              style={{
                transformOrigin: "bottom center",
                transform: `rotate(${i * 30}deg)`,
              }}
              animate={{
                scaleY: [0.5, 1.5, 0.5],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        {/* Logo Animation */}
        <AnimatePresence>
          {showLogo && (
            <motion.div
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="mb-8"
            >
              <div className="relative">
                {/* Glow Effect */}
                <motion.div
                  className="absolute inset-0 bg-amber-400 rounded-full blur-3xl"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />

                {/* Logo Container */}
                <motion.div
                  className="relative w-32 h-32 bg-gradient-to-br from-amber-400 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                >
                  <Diamond className="w-16 h-16 text-black" />
                </motion.div>

                {/* Orbiting Elements */}
                {Array.from({ length: 3 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-4 h-4 bg-amber-300 rounded-full"
                    style={{
                      top: "50%",
                      left: "50%",
                      marginTop: "-8px",
                      marginLeft: "-8px",
                    }}
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 3 - i * 0.5,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                    transformTemplate={({ rotate }) =>
                      `rotate(${rotate}) translateX(${60 + i * 20}px) rotate(-${rotate})`
                    }
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Brand Name */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: showLogo ? 1 : 0, y: showLogo ? 0 : 50 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-6"
        >
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-wider mb-2">
            <motion.span
              className="inline-block bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              style={{ backgroundSize: "200% 200%" }}
            >
              LUMINOIR
            </motion.span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <AnimatePresence>
          {showTagline && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <p className="text-xl md:text-2xl text-gray-300 font-light tracking-wide">
                <motion.span
                  animate={{
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  Gold is dead. Meet Eternal Brilliance.
                </motion.span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading Progress */}
        <AnimatePresence>
          {showProgress && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-md"
            >
              {/* Progress Bar */}
              <div className="relative mb-6">
                <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full relative"
                    style={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Shimmer Effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    />
                  </motion.div>
                </div>

                {/* Progress Percentage */}
                <div className="flex justify-between items-center mt-3">
                  <motion.span
                    key={phases[currentPhase]}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="text-sm text-gray-400 font-medium"
                  >
                    {phases[currentPhase]}
                  </motion.span>
                  <span className="text-sm text-amber-400 font-bold">{progress}%</span>
                </div>
              </div>

              {/* Loading Dots */}
              <div className="flex justify-center space-x-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 bg-amber-400 rounded-full"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Completion Animation */}
        {progress >= 100 && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.div
              className="w-96 h-96 border-4 border-amber-400 rounded-full"
              animate={{
                scale: [1, 20],
                opacity: [1, 0],
              }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </motion.div>
        )}
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          <Sparkles className="w-8 h-8 text-amber-400/50" />
        </motion.div>
      </div>

      <div className="absolute top-8 right-8">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          <Crown className="w-8 h-8 text-amber-400/50" />
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          <Diamond className="w-6 h-6 text-amber-400/30" />
        </motion.div>
      </div>

      <div className="absolute bottom-8 right-8">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          <Sparkles className="w-6 h-6 text-amber-400/30" />
        </motion.div>
      </div>

      {/* Vignette Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/30" />
    </div>
  )
}
