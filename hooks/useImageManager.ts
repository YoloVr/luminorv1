"use client"
import { useState } from "react"

interface ImageConfig {
  src: string
  alt: string
  fallback?: string
  placeholder?: string
}

export function useImageManager() {
  const [imageCache, setImageCache] = useState<Map<string, boolean>>(new Map())

  const preloadImage = (src: string): Promise<boolean> => {
    return new Promise((resolve) => {
      if (imageCache.has(src)) {
        resolve(imageCache.get(src)!)
        return
      }

      const img = new Image()
      img.onload = () => {
        setImageCache((prev) => new Map(prev).set(src, true))
        resolve(true)
      }
      img.onerror = () => {
        setImageCache((prev) => new Map(prev).set(src, false))
        resolve(false)
      }
      img.src = src
    })
  }

  const preloadImages = async (images: string[]) => {
    const promises = images.map(preloadImage)
    return Promise.all(promises)
  }

  const getImageStatus = (src: string) => {
    return imageCache.get(src)
  }

  return {
    preloadImage,
    preloadImages,
    getImageStatus,
    imageCache,
  }
}
