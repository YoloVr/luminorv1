// Central image configuration for local images
export const imageConfig = {
  // Hero/Background Images
  hero: {
    background: "/images/hero/hero-background.jpg",
    overlay: "/images/hero/hero-overlay.png",
  },

  // Product Images
  products: {
    ring: "/images/products/stellar-infinity-ring.jpg",
    necklace: "/images/products/phantom-chain-necklace.jpg",
    bracelet: "/images/products/dominance-cuff-bracelet.jpg",
    earrings: "/images/products/void-studs-earrings.jpg",
    gourmette: "/images/products/emperor-links-gourmette.jpg",
    serpentBracelet: "/images/products/serpent-embrace-bracelet.jpg",
  },

  // 3D Showcase Images
  showcase: {
    ring3d: "/images/3d/ring-3d-model.jpg",
    necklace3d: "/images/3d/necklace-3d-model.jpg",
    bracelet3d: "/images/3d/bracelet-3d-model.jpg",
    earrings3d: "/images/3d/earrings-3d-model.jpg",
  },

  // Comparison Images
  comparison: {
    steelSample: "/images/materials/luminoir-steel-sample.jpg",
    goldSample: "/images/materials/14k-gold-sample.jpg",
    steelMicroscope: "/images/materials/steel-microscope.jpg",
    goldMicroscope: "/images/materials/gold-microscope.jpg",
    steelTexture: "/images/materials/steel-texture.jpg",
    goldTexture: "/images/materials/gold-texture.jpg",
  },

  // Lifestyle Images
  lifestyle: {
    wearingRing: "/images/lifestyle/woman-wearing-ring.jpg",
    wearingNecklace: "/images/lifestyle/man-wearing-necklace.jpg",
    collection: "/images/lifestyle/jewelry-collection.jpg",
    elegantWoman: "/images/lifestyle/elegant-woman.jpg",
    businessMan: "/images/lifestyle/business-man.jpg",
    couple: "/images/lifestyle/couple-jewelry.jpg",
  },

  // Brand Images
  brand: {
    logo: "/images/brand/luminoir-logo.svg",
    logoWhite: "/images/brand/luminoir-logo-white.svg",
    certificate: "/images/brand/quality-certificate.jpg",
    warranty: "/images/brand/lifetime-warranty.jpg",
  },

  // Testimonial Images
  testimonials: {
    victoria: "/images/testimonials/victoria-chen.jpg",
    alexander: "/images/testimonials/alexander-ross.jpg",
    isabella: "/images/testimonials/isabella-martinez.jpg",
  },

  // Category Images
  categories: {
    earrings: "/images/categories/earrings-category.jpg",
    necklaces: "/images/categories/necklaces-category.jpg",
    bracelets: "/images/categories/bracelets-category.jpg",
    gourmettes: "/images/categories/gourmettes-category.jpg",
  },

  // Process Images
  process: {
    forging: "/images/process/steel-forging.jpg",
    polishing: "/images/process/hand-polishing.jpg",
    quality: "/images/process/quality-control.jpg",
    packaging: "/images/process/luxury-packaging.jpg",
  },
}

// Helper function to get image with fallback
export function getImageUrl(path: string, fallback = "/placeholder.svg?height=400&width=400"): string {
  return path || fallback
}

// Helper function for responsive images
export function getResponsiveImageUrl(path: string, size: "sm" | "md" | "lg" | "xl" = "md"): string {
  if (!path) return "/placeholder.svg?height=400&width=400"

  const sizes = {
    sm: "?w=300&h=300",
    md: "?w=600&h=600",
    lg: "?w=1200&h=1200",
    xl: "?w=1920&h=1920",
  }

  return `${path}${sizes[size]}`
}
