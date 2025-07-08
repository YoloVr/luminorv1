"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Heart, Eye, ShoppingCart, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { imageConfig, getImageUrl } from "./image-config"
import { useTranslation } from "@/hooks/useTranslation"

interface ProductCardProps {
  product: {
    id: number
    nameKey: string
    categoryKey: string
    type: string
    price: number
    originalPrice: number
    discount: number
    descKey: string
    features: string[]
    imageKey: keyof typeof imageConfig.products
    rating?: number
    reviews?: number
  }
  index: number
}

export function EnhancedProductCard({ product, index }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const { t } = useTranslation()

  const handleImageLoad = () => {
    setImageLoaded(true)
    setImageError(false)
  }

  const handleImageError = () => {
    setImageError(true)
    setImageLoaded(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card className="bg-white border-0 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
        {/* Product Image */}
        <div className="relative h-80 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
          {/* Loading State */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-gray-500 text-sm">Loading...</p>
              </div>
            </div>
          )}

          {/* Error State */}
          {imageError && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="text-center text-gray-400">
                <div className="w-20 h-20 bg-gray-300 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Eye className="w-8 h-8" />
                </div>
                <p className="text-sm">Image coming soon</p>
              </div>
            </div>
          )}

          {/* Real Product Image */}
          <img
            src={getImageUrl(imageConfig.products[product.imageKey]) || "/placeholder.svg"}
            alt={t(product.nameKey)}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
              isHovered ? "scale-110" : "scale-100"
            } ${imageLoaded && !imageError ? "opacity-100" : "opacity-0"}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col space-y-2">
            <Badge className="bg-black text-white">PREMIUM</Badge>
            {product.discount > 0 && <Badge className="bg-red-500 text-white">-{product.discount}%</Badge>}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
            <div className="flex flex-col space-y-2">
              <Button size="sm" variant="outline" className="bg-white/90 backdrop-blur-sm hover:bg-white">
                <Heart className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline" className="bg-white/90 backdrop-blur-sm hover:bg-white">
                <Eye className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick View Button */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
            <Button size="sm" className="bg-white text-black hover:bg-gray-100">
              Quick View
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          {/* Category */}
          <div className="mb-2">
            <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">{t(product.categoryKey)}</span>
          </div>

          {/* Product Name */}
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
            {t(product.nameKey)}
          </h3>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating!) ? "text-amber-400 fill-current" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500 ml-2">({product.reviews || 0} reviews)</span>
            </div>
          )}

          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{t(product.descKey)}</p>

          {/* Features */}
          <div className="flex flex-wrap gap-1 mb-4">
            {product.features.slice(0, 3).map((feature: string, i: number) => (
              <Badge key={i} variant="outline" className="text-xs">
                {t(feature)}
              </Badge>
            ))}
            {product.features.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{product.features.length - 3} more
              </Badge>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-gray-900">${product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
              )}
            </div>
            {product.discount > 0 && (
              <Badge className="bg-red-100 text-red-800">Save ${product.originalPrice - product.price}</Badge>
            )}
          </div>

          {/* CTA */}
          <Button className="w-full bg-black hover:bg-gray-800 text-white transition-all duration-300 hover:shadow-lg">
            <ShoppingCart className="w-4 h-4 mr-2" />
            {t("addToCollection")}
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
