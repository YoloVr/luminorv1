"use client"
import { motion } from "framer-motion"
import { imageConfig, getImageUrl } from "./image-config"

export function ProductShowcaseEnhanced() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Background with real image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${imageConfig.hero.background})`,
          filter: "brightness(0.3) contrast(1.2)",
        }}
      />

      {/* Floating Product Images with real photos */}
      <div className="absolute inset-0">
        {/* Main Ring */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <div className="relative w-full h-full">
            <img
              src={getImageUrl(imageConfig.products.ring, 256, 256) || "/placeholder.svg"}
              alt="Stellar Infinity Ring"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
              style={{
                filter: "drop-shadow(0 25px 50px rgba(255, 215, 0, 0.3))",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
          </div>
        </motion.div>

        {/* Necklace */}
        <motion.div
          className="absolute top-1/3 right-1/4 w-48 h-48"
          animate={{
            y: [0, -15, 0],
            rotate: [0, -3, 0],
          }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <div className="relative w-full h-full">
            <img
              src={getImageUrl(imageConfig.products.necklace, 192, 192) || "/placeholder.svg"}
              alt="Phantom Chain Necklace"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
              style={{
                filter: "drop-shadow(0 20px 40px rgba(255, 215, 0, 0.25))",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
          </div>
        </motion.div>

        {/* Bracelet */}
        <motion.div
          className="absolute bottom-1/3 left-1/3 w-40 h-40"
          animate={{
            y: [0, -10, 0],
            rotate: [0, 2, 0],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        >
          <div className="relative w-full h-full">
            <img
              src={getImageUrl(imageConfig.products.bracelet, 160, 160) || "/placeholder.svg"}
              alt="Dominance Cuff Bracelet"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
              style={{
                filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.2))",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
          </div>
        </motion.div>

        {/* Earrings */}
        <motion.div
          className="absolute bottom-1/4 right-1/3 w-32 h-32"
          animate={{
            y: [0, -8, 0],
            rotate: [0, -2, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <div className="relative w-full h-full">
            <img
              src={getImageUrl(imageConfig.products.earrings, 128, 128) || "/placeholder.svg"}
              alt="Void Studs Earrings"
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
              style={{
                filter: "drop-shadow(0 12px 25px rgba(255, 215, 0, 0.15))",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
          </div>
        </motion.div>
      </div>

      {/* Sparkle Effects */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-amber-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
    </div>
  )
}
