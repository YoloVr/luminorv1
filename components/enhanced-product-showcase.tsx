"use client"
import { motion } from "framer-motion"
import { imageConfig, getImageUrl } from "./image-config"

export function EnhancedProductShowcase() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Background with real hero image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.5)), url(${getImageUrl(imageConfig.hero.background)})`,
        }}
      />

      {/* Floating Product Images with enhanced structure */}
      <div className="absolute inset-0">
        {/* Central Hero Product - Main Focus */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 z-5"
          animate={{
            y: [0, -25, 0],
            rotate: [0, 8, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <div className="relative w-full h-full group">
            <div className="absolute -inset-8 bg-gradient-to-r from-amber-400/30 to-yellow-600/30 rounded-full blur-3xl animate-pulse"></div>
            <img
              src={getImageUrl(imageConfig.products.ring) || "/placeholder.svg"}
              alt="Stellar Infinity Ring - Premium Steel Jewelry"
              className="relative w-full h-full object-cover rounded-3xl shadow-2xl transition-all duration-500 group-hover:scale-110"
              style={{
                filter: "drop-shadow(0 30px 60px rgba(255, 215, 0, 0.4)) brightness(1.1) contrast(1.2)",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl" />
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-black/90 backdrop-blur-xl text-white px-6 py-3 rounded-2xl text-lg font-bold border border-amber-400/30">
              ✨ Stellar Infinity Ring
            </div>
          </div>
        </motion.div>

        {/* Orbiting Products - Structured Layout */}
        {/* Top Left - Necklace */}
        <motion.div
          className="absolute top-[15%] left-[10%] w-56 h-56 z-3"
          animate={{
            y: [0, -20, 0],
            rotate: [0, -5, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <div className="relative w-full h-full group">
            <div className="absolute -inset-6 bg-gradient-to-br from-amber-300/20 to-yellow-500/20 rounded-full blur-2xl"></div>
            <img
              src={getImageUrl(imageConfig.products.necklace) || "/placeholder.svg"}
              alt="Phantom Chain Necklace - Ultra Premium Steel"
              className="relative w-full h-full object-cover rounded-2xl shadow-xl transition-all duration-500 group-hover:scale-105 group-hover:rotate-3"
              style={{
                filter: "drop-shadow(0 25px 50px rgba(255, 215, 0, 0.3))",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl" />
            <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm font-semibold">
              Phantom Chain
            </div>
          </div>
        </motion.div>

        {/* Top Right - Bracelet */}
        <motion.div
          className="absolute top-[20%] right-[8%] w-48 h-48 z-3"
          animate={{
            y: [0, -15, 0],
            rotate: [0, 6, 0],
            x: [0, -8, 0],
          }}
          transition={{
            duration: 7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        >
          <div className="relative w-full h-full group">
            <div className="absolute -inset-4 bg-gradient-to-tl from-amber-400/25 to-yellow-600/25 rounded-full blur-xl"></div>
            <img
              src={getImageUrl(imageConfig.products.bracelet) || "/placeholder.svg"}
              alt="Dominance Cuff Bracelet - Luxury Steel"
              className="relative w-full h-full object-cover rounded-2xl shadow-xl transition-all duration-500 group-hover:scale-105 group-hover:-rotate-2"
              style={{
                filter: "drop-shadow(0 20px 40px rgba(255, 215, 0, 0.25))",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl" />
            <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm font-semibold">
              Dominance Cuff
            </div>
          </div>
        </motion.div>

        {/* Bottom Left - Earrings */}
        <motion.div
          className="absolute bottom-[25%] left-[15%] w-40 h-40 z-3"
          animate={{
            y: [0, -12, 0],
            rotate: [0, -4, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <div className="relative w-full h-full group">
            <div className="absolute -inset-3 bg-gradient-to-bl from-amber-300/20 to-yellow-400/20 rounded-full blur-lg"></div>
            <img
              src={getImageUrl(imageConfig.products.earrings) || "/placeholder.svg"}
              alt="Void Studs Earrings - Minimalist Steel"
              className="relative w-full h-full object-cover rounded-2xl shadow-xl transition-all duration-500 group-hover:scale-110"
              style={{
                filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.2))",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl" />
            <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm text-white px-3 py-2 rounded-xl text-xs font-semibold">
              Void Studs
            </div>
          </div>
        </motion.div>

        {/* Bottom Right - Gourmette */}
        <motion.div
          className="absolute bottom-[20%] right-[12%] w-44 h-44 z-3"
          animate={{
            y: [0, -18, 0],
            rotate: [0, 7, 0],
            x: [0, -5, 0],
          }}
          transition={{
            duration: 6.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1.5,
          }}
        >
          <div className="relative w-full h-full group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-amber-400/22 to-yellow-500/22 rounded-full blur-xl"></div>
            <img
              src={getImageUrl(imageConfig.products.gourmette) || "/placeholder.svg"}
              alt="Emperor Links Gourmette - Premium Chain"
              className="relative w-full h-full object-cover rounded-2xl shadow-xl transition-all duration-500 group-hover:scale-105 group-hover:rotate-1"
              style={{
                filter: "drop-shadow(0 22px 45px rgba(255, 215, 0, 0.28))",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl" />
            <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm font-semibold">
              Emperor Links
            </div>
          </div>
        </motion.div>

        {/* Additional Floating Element - Serpent Bracelet */}
        <motion.div
          className="absolute top-[60%] left-[5%] w-36 h-36 z-2"
          animate={{
            y: [0, -10, 0],
            rotate: [0, -3, 0],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 9,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 3,
          }}
        >
          <div className="relative w-full h-full group">
            <div className="absolute -inset-3 bg-gradient-to-l from-amber-300/15 to-yellow-400/15 rounded-full blur-lg"></div>
            <img
              src={getImageUrl(imageConfig.products.serpentBracelet) || "/placeholder.svg"}
              alt="Serpent Embrace Bracelet - Artistic Steel"
              className="relative w-full h-full object-cover rounded-2xl shadow-lg transition-all duration-500 group-hover:scale-105"
              style={{
                filter: "drop-shadow(0 12px 25px rgba(255, 215, 0, 0.15))",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent rounded-2xl" />
            <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-xs font-medium">
              Serpent Embrace
            </div>
          </div>
        </motion.div>
      </div>

      {/* Enhanced Connecting Lines/Orbits */}
      <div className="absolute inset-0 z-1">
        {/* Orbital rings */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-amber-400/10 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-amber-400/5 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
      </div>

      {/* Enhanced Sparkle Effects */}
      <div className="absolute inset-0">
        {/* Enhanced Sparkle Effects with more structure */}
        <div className="absolute inset-0 z-4">
          {/* Large sparkles */}
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={`large-${i}`}
              className="absolute w-2 h-2 bg-amber-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 2, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 3,
              }}
            />
          ))}

          {/* Medium sparkles */}
          {Array.from({ length: 25 }).map((_, i) => (
            <motion.div
              key={`medium-${i}`}
              className="absolute w-1.5 h-1.5 bg-yellow-300 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 0.8, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
            />
          ))}

          {/* Small sparkles */}
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.div
              key={`small-${i}`}
              className="absolute w-1 h-1 bg-amber-300 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 0.6, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 1.5 + Math.random() * 1.5,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Floating light rays */}
        <div className="absolute inset-0 z-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={`ray-${i}`}
              className="absolute w-px h-32 bg-gradient-to-t from-transparent via-amber-400/30 to-transparent"
              style={{
                left: `${10 + i * 12}%`,
                top: `${Math.random() * 60 + 20}%`,
                transformOrigin: "bottom",
              }}
              animate={{
                rotate: [0, 15, -15, 0],
                opacity: [0.3, 0.7, 0.3],
                scaleY: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.5,
              }}
            />
          ))}
        </div>
      </div>

      {/* Premium Atmosphere Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/60 z-6" />

      {/* Luxury brand watermark */}
      <div className="absolute bottom-8 right-8 z-7">
        <motion.div
          className="text-white/20 text-6xl font-bold tracking-wider"
          animate={{
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
          }}
        >
          LUMINOIR
        </motion.div>
      </div>

      {/* Floating geometric shapes for depth */}
      <div className="absolute inset-0 z-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={`geo-${i}`}
            className="absolute border border-amber-400/10 rounded-full"
            style={{
              width: `${100 + i * 50}px`,
              height: `${100 + i * 50}px`,
              left: `${Math.random() * 80 + 10}%`,
              top: `${Math.random() * 80 + 10}%`,
            }}
            animate={{
              rotate: 360,
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/50" />
    </div>
  )
}
