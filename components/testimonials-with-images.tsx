"use client"
import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"
import { Card } from "@/components/ui/card"
import { imageConfig, getImageUrl } from "./image-config"
import { useTranslation } from "@/hooks/useTranslation"

export function TestimonialsWithImages() {
  const { t } = useTranslation()

  const testimonials = [
    {
      name: "Victoria Chen",
      role: "Fashion Influencer",
      image: imageConfig.testimonials.victoria,
      testimonialKey: "victoriaTestimonial",
      rating: 5,
      verified: true,
    },
    {
      name: "Alexander Ross",
      role: "Celebrity Stylist",
      image: imageConfig.testimonials.alexander,
      testimonialKey: "alexanderTestimonial",
      rating: 5,
      verified: true,
    },
    {
      name: "Isabella Martinez",
      role: "Luxury Consultant",
      image: imageConfig.testimonials.isabella,
      testimonialKey: "isabellaTestimonial",
      rating: 5,
      verified: true,
    },
  ]

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-sm font-semibold text-amber-600 uppercase tracking-wider mb-2 block">
              {t("clientTestimonials")}
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              {t("theAuraSpeaks")} <span className="text-amber-600">{t("speaks")}</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t("testimonialsSubtitle")}</p>
          </motion.div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="p-8 h-full bg-white shadow-xl hover:shadow-2xl transition-all duration-300 border-0">
                {/* Quote Icon */}
                <div className="mb-6">
                  <Quote className="w-8 h-8 text-amber-400" />
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < testimonial.rating ? "text-amber-400 fill-current" : "text-gray-300"}`}
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                  "{t(testimonial.testimonialKey)}"
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center">
                  <div className="relative">
                    <img
                      src={getImageUrl(testimonial.image) || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover shadow-lg"
                    />
                    {testimonial.verified && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
