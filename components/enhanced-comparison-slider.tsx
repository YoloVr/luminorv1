"use client"
import { useState, useRef } from "react"
import type React from "react"

import { motion } from "framer-motion"
import { ArrowRight, CheckCircle, XCircle } from "lucide-react"
import { useTranslation } from "@/hooks/useTranslation"

export function EnhancedComparisonSlider() {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const sliderRef = useRef<HTMLDivElement>(null)
  const { t } = useTranslation()

  const handleMouseDown = () => setIsDragging(true)
  const handleMouseUp = () => setIsDragging(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return

    const rect = sliderRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !sliderRef.current) return

    const rect = sliderRef.current.getBoundingClientRect()
    const x = e.touches[0].clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  return (
    <div className="relative w-full max-w-5xl mx-auto">
      <div
        ref={sliderRef}
        className="relative h-[500px] rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing shadow-2xl"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
      >
        {/* LUMINOIR Steel Side */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-amber-100">
            <div className="h-full flex items-center justify-center p-8">
              <div className="text-center max-w-md">
                <h3 className="text-4xl font-bold text-gray-900 mb-4">{t("luminoirSteel")}</h3>
                <p className="text-gray-700 mb-8 font-semibold text-lg">The Future of Luxury</p>

                {/* Steel Benefits */}
                <div className="space-y-4 text-left">
                  {[
                    { key: "hundredPercentHypoallergenic" },
                    { key: "completelyWaterproof" },
                    { key: "neverFades" },
                    { key: "lifetimeDurability" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center space-x-4 bg-white/70 rounded-lg p-4 shadow-sm"
                    >
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                      <span className="text-base font-semibold text-gray-800">{t(item.key)}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 14K Gold Side */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-red-50">
            <div className="h-full flex items-center justify-center p-8">
              <div className="text-center max-w-md">
                <h3 className="text-4xl font-bold text-gray-900 mb-4">{t("fourteenKGold")}</h3>
                <p className="text-gray-700 mb-8 font-semibold text-lg">Traditional Luxury</p>

                {/* Gold Disadvantages */}
                <div className="space-y-4 text-left">
                  {[
                    { key: "causesAllergies" },
                    { key: "tarnishesOverTime" },
                    { key: "fadesAndScratches" },
                    { key: "requiresMaintenance" },
                  ].map((item, i) => (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center space-x-4 bg-white/70 rounded-lg p-4 shadow-sm"
                    >
                      <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                      <span className="text-base font-semibold text-gray-800">{t(item.key)}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl cursor-col-resize z-10"
          style={{ left: `${sliderPosition}%` }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        >
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center border-4 border-amber-400">
            <ArrowRight className="w-5 h-5 text-gray-600" />
          </div>
        </div>

        {/* Simple Text Labels */}
        <div className="absolute top-6 left-6 bg-amber-400 text-black px-6 py-3 rounded-lg font-bold text-base shadow-lg">
          LUMINOIR STEEL
        </div>

        <div className="absolute top-6 right-6 bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold text-base shadow-lg">
          14K GOLD
        </div>
      </div>

      {/* Instruction */}
      <p className="text-center text-gray-400 mt-6 text-sm">{t("dragToCompare")}</p>
    </div>
  )
}
