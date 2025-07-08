"use client"
import { useState, useEffect } from "react"
import Image from "next/image"
import { useImageManager } from "@/hooks/useImageManager"

interface SmartImageProps {
  src: string
  alt: string
  width: number
  height: number
  fallback?: string
  placeholder?: string
  className?: string
  priority?: boolean
}

export function SmartImage({
  src,
  alt,
  width,
  height,
  fallback = "/images/placeholder.jpg",
  placeholder = "/images/loading.jpg",
  className = "",
  priority = false,
}: SmartImageProps) {
  const [currentSrc, setCurrentSrc] = useState(placeholder)
  const [isLoading, setIsLoading] = useState(true)
  const { preloadImage } = useImageManager()

  useEffect(() => {
    const loadImage = async () => {
      const success = await preloadImage(src)
      if (success) {
        setCurrentSrc(src)
      } else if (fallback) {
        const fallbackSuccess = await preloadImage(fallback)
        setCurrentSrc(fallbackSuccess ? fallback : placeholder)
      }
      setIsLoading(false)
    }

    loadImage()
  }, [src, fallback, placeholder, preloadImage])

  return (
    <div className={`relative ${className}`}>
      <Image
        src={currentSrc || "/placeholder.svg"}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={`transition-all duration-300 ${isLoading ? "blur-sm" : "blur-0"}`}
      />

      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="w-8 h-8 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}
