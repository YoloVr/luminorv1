"use client"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { useTranslation } from "@/hooks/useTranslation"

export function ConversationTestimonials() {
  const { t } = useTranslation()

  const conversationTestimonials = [
    {
      id: 1,
      name: "Victoria Chen",
      role: "Fashion Influencer",
      conversationImage: "/images/conversations/victoria-conversation.jpg",
      alt: "Conversation with Victoria Chen about LUMINOIR jewelry",
    },
    {
      id: 2,
      name: "Alexander Ross",
      role: "Celebrity Stylist",
      conversationImage: "/images/conversations/alexander-conversation.jpg",
      alt: "Conversation with Alexander Ross about LUMINOIR quality",
    },
    {
      id: 3,
      name: "Isabella Martinez",
      role: "Luxury Consultant",
      conversationImage: "/images/conversations/isabella-conversation.jpg",
      alt: "Conversation with Isabella Martinez about LUMINOIR experience",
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

        {/* Conversation Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {conversationTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="p-0 h-full bg-white shadow-xl hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden group">
                {/* Conversation Image */}
                <div className="relative h-80 bg-gray-100 overflow-hidden">
                  {/* Loading State */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                    <div className="text-center text-gray-400">
                      <div className="w-16 h-16 bg-gray-300 rounded-lg mx-auto mb-4 flex items-center justify-center">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <p className="text-sm"></p>
                      <p className="text-xs text-gray-500 mt-1"></p>
                    </div>
                  </div>

                  {/* Actual Conversation Image */}
                  <img
                    src={testimonial.conversationImage || "/placeholder.svg"}
                    alt={testimonial.alt}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                    onLoad={(e) => {
                      e.currentTarget.previousElementSibling?.classList.add("hidden")
                    }}
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                    }}
                  />

                  {/* Overlay for better text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Verified Badge */}
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>Verified</span>
                  </div>

                  {/* Platform Badge */}
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-xs font-medium">
                    💬 Real Conversation
                  </div>
                </div>

                {/* Client Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>

                  {/* Conversation Preview */}
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 italic">"Real conversation about LUMINOIR experience..."</p>
                    <div className="mt-2 flex items-center text-xs text-gray-500">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>Recent conversation</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <p className="text-gray-600 mb-4">Join thousands of satisfied customers</p>
            <div className="flex justify-center items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <span className="text-2xl mr-2">⭐</span>
                <span>4.9/5 Rating</span>
              </div>
              <div className="w-px h-4 bg-gray-300"></div>
              <div className="flex items-center">
                <span className="text-2xl mr-2">💬</span>
                <span>1000+ Reviews</span>
              </div>
              <div className="w-px h-4 bg-gray-300"></div>
              <div className="flex items-center">
                <span className="text-2xl mr-2">✅</span>
                <span>Verified Buyers</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
