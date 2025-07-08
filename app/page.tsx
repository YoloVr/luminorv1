"use client"
import { useState, useEffect, useRef } from "react"

import { motion } from "framer-motion"
import { Play, Shield, ShoppingCart, Crown, Award, Diamond, ChevronDown, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useTranslation } from "@/hooks/useTranslation"
import { EnhancedProductShowcase } from "@/components/enhanced-product-showcase"
import { EnhancedProductCard } from "@/components/enhanced-product-card"
import { EnhancedComparisonSlider } from "@/components/enhanced-comparison-slider"
import { ConversationTestimonials } from "@/components/conversation-testimonials"
import { imageConfig } from "@/components/image-config"

// Professional Language Selector with Flags
function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false)
  const { currentLang, changeLanguage } = useTranslation()

  const languages = [
    { code: "en" as const, name: "English", flag: "🇺🇸", shortName: "EN" },
    { code: "ar" as const, name: "العربية", flag: "🇸🇦", shortName: "AR" },
    { code: "fr" as const, name: "Français", flag: "🇫🇷", shortName: "FR" },
  ]

  const currentLanguage = languages.find((l) => l.code === currentLang) || languages[0]

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg hover:bg-white/20 transition-all duration-300 min-w-[120px]"
      >
        <span className="text-xl" role="img" aria-label={currentLanguage.name}>
          {currentLanguage.flag}
        </span>
        <span className="text-sm font-medium text-white">{currentLanguage.shortName}</span>
        <ChevronDown className={`w-4 h-4 text-white transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-black/95 backdrop-blur-xl border border-white/20 rounded-lg overflow-hidden z-50 min-w-[180px]">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                changeLanguage(lang.code)
                setIsOpen(false)
              }}
              className={`flex items-center space-x-3 w-full px-4 py-3 text-left hover:bg-white/10 transition-colors ${
                currentLang === lang.code ? "bg-white/5" : ""
              }`}
            >
              <span className="text-xl" role="img" aria-label={lang.name}>
                {lang.flag}
              </span>
              <div className="flex flex-col">
                <span className="text-white text-sm font-medium">{lang.shortName}</span>
                <span className="text-white/70 text-xs">{lang.name}</span>
              </div>
              {currentLang === lang.code && (
                <svg className="w-4 h-4 text-amber-400 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Professional Header with Logo
function ProfessionalHeader() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/95 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img
              src={imageConfig.brand.logoWhite || "/placeholder.svg"}
              alt="LUMINOIR Logo"
              className="w-10 h-10"
              onError={(e) => {
                // Fallback to icon if logo image fails
                e.currentTarget.style.display = "none"
                e.currentTarget.nextElementSibling?.classList.remove("hidden")
              }}
            />
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-yellow-600 rounded-lg flex items-center justify-center hidden">
              <Diamond className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-bold text-white tracking-wider">LUMINOIR</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {["Collection", "Technology", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-white/80 hover:text-white transition-colors text-sm font-medium"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <LanguageSelector />
            <Button size="sm" className="bg-white text-black hover:bg-gray-100">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Shop
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

// Main Component
export default function LuminoirProfessional() {
  const [isLoading, setIsLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState("all")
  const heroRef = useRef<HTMLDivElement>(null)
  const { t } = useTranslation()

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  const products = [
    {
      id: 1,
      nameKey: "stellarInfinity",
      categoryKey: "earringsCategory",
      type: "earrings",
      price: 299,
      originalPrice: 399,
      discount: 25,
      descKey: "stellarInfinityDesc",
      features: ["hypoallergenic", "waterproof", "lifetimeShine", "comfortFit"],
      imageKey: "earrings" as const,
      rating: 5,
      reviews: 127,
    },
    {
      id: 2,
      nameKey: "phantomChain",
      categoryKey: "necklacesCategory",
      type: "necklaces",
      price: 449,
      originalPrice: 599,
      discount: 25,
      descKey: "phantomChainDesc",
      features: ["antiTarnish", "sweatProof", "magneticClasp", "premiumWeight"],
      imageKey: "necklace" as const,
      rating: 5,
      reviews: 89,
    },
    {
      id: 3,
      nameKey: "dominanceCuff",
      categoryKey: "braceletsCategory",
      type: "bracelets",
      price: 199,
      originalPrice: 299,
      discount: 33,
      descKey: "dominanceCuffDesc",
      features: ["adjustable", "scratchResistant", "comfortFit", "signatureDesign"],
      imageKey: "bracelet" as const,
      rating: 5,
      reviews: 156,
    },
    {
      id: 4,
      nameKey: "emperorLinks",
      categoryKey: "gourmettesCategory",
      type: "gourmettes",
      price: 599,
      originalPrice: 799,
      discount: 25,
      descKey: "emperorLinksDesc",
      features: ["handPolished", "premiumWeight", "signatureBox", "limitedEdition"],
      imageKey: "gourmette" as const,
      rating: 5,
      reviews: 73,
    },
    {
      id: 5,
      nameKey: "voidStuds",
      categoryKey: "earringsCategory",
      type: "earrings",
      price: 179,
      originalPrice: 249,
      discount: 28,
      descKey: "voidStudsDesc",
      features: ["secureBacks", "dailyWear", "giftReady", "timelessDesign"],
      imageKey: "earrings" as const,
      rating: 4,
      reviews: 94,
    },
    {
      id: 6,
      nameKey: "serpentEmbrace",
      categoryKey: "braceletsCategory",
      type: "bracelets",
      price: 349,
      originalPrice: 449,
      discount: 22,
      descKey: "serpentEmbraceDesc",
      features: ["flexible", "skinSafe", "uniqueDesign", "artisticForm"],
      imageKey: "serpentBracelet" as const,
      rating: 5,
      reviews: 112,
    },
  ]

  const filteredProducts = activeFilter === "all" ? products : products.filter((p) => p.type === activeFilter)

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <div className="text-center">
          <motion.div
            className="w-16 h-16 border-4 border-amber-400 border-t-transparent rounded-full mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />
          <h2 className="text-2xl font-bold text-white mb-2">LUMINOIR</h2>
          <p className="text-gray-400">{t("craftingExcellence")}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <ProfessionalHeader />

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen bg-black overflow-hidden">
        {/* Enhanced Product Showcase Background */}
        <div className="absolute inset-0">
          <EnhancedProductShowcase />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
                {t("goldIsDead")}
                <span className="block bg-gradient-to-r from-amber-400 to-yellow-600 bg-clip-text text-transparent">
                  {t("meetEternalBrilliance")}
                </span>
              </h1>

              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">{t("heroSubtitle")}</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-black hover:bg-gray-100 px-8 py-4">
                  <Crown className="w-5 h-5 mr-2" />
                  {t("ownTheAura")}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 py-4 bg-transparent"
                >
                  <Play className="w-5 h-5 mr-2" />
                  {t("watchOurStory")}
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex justify-center space-x-8 mt-12 text-sm text-gray-400">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4" />
                  <span>{t("dayGuarantee")}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4" />
                  <span>{t("freeExpressShipping")}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4" />
                  <span>{t("lifetimeWarranty")}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="text-white/60"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-sm font-semibold text-amber-600 uppercase tracking-wider mb-2 block">
                {t("masterpieceCollection")}
              </span>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">{t("theCollection")}</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t("collectionSubtitle")}</p>
            </motion.div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { key: "all", label: t("allMasterpieces") },
              { key: "earrings", label: t("earrings") },
              { key: "necklaces", label: t("necklaces") },
              { key: "bracelets", label: t("bracelets") },
              { key: "gourmettes", label: t("gourmettes") },
            ].map((filter) => (
              <Button
                key={filter.key}
                variant={activeFilter === filter.key ? "default" : "outline"}
                onClick={() => setActiveFilter(filter.key)}
                className={activeFilter === filter.key ? "bg-black text-white" : ""}
              >
                {filter.label}
              </Button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <EnhancedProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Technology Section */}
      <section id="technology" className="py-20 px-6 bg-black text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="bg-amber-400 text-black mb-4">{t("superiorTechnology")}</Badge>
              <h2 className="text-4xl md:text-6xl font-bold mb-4">
                {t("whySteelDominates")} <span className="text-amber-400">{t("dominatesGold")}</span> {t("gold")}
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">{t("comparisonSubtitle")}</p>
            </motion.div>
          </div>

          {/* Enhanced Interactive Comparison Slider */}
          <div className="mb-20">
            <EnhancedComparisonSlider />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <ConversationTestimonials />

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-amber-400 to-yellow-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-4xl md:text-6xl font-bold text-black mb-6">{t("joinTheRevolution")}</h2>
            <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">{t("finalCtaSubtitle")}</p>
            <Button size="lg" className="bg-black text-white hover:bg-gray-800 px-12 py-4">
              <Crown className="w-5 h-5 mr-2" />
              {t("enterTheCollection")}
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <img
                src={imageConfig.brand.logoWhite || "/placeholder.svg"}
                alt="LUMINOIR Logo"
                className="w-12 h-12"
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                  e.currentTarget.nextElementSibling?.classList.remove("hidden")
                }}
              />
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-yellow-600 rounded-lg flex items-center justify-center hidden">
                <Diamond className="w-7 h-7 text-black" />
              </div>
              <span className="text-3xl font-bold tracking-wider">LUMINOIR</span>
            </div>
            <p className="text-gray-400 mb-8">{t("ultraPremiumSteel")}</p>

            <div className="flex justify-center space-x-8 text-gray-400">
              {[
                { key: "privacyPolicy", label: t("privacyPolicy") },
                { key: "termsOfService", label: t("termsOfService") },
                { key: "contactUs", label: t("contactUs") },
                { key: "instagram", label: t("instagram") },
              ].map((link) => (
                <a key={link.key} href="#" className="hover:text-white transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="text-center border-t border-gray-800 pt-8">
            <p className="text-gray-500">{t("allRightsReserved")}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
