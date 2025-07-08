// External image URLs configuration
export const externalImages = {
  // Unsplash jewelry images (free to use)
  products: {
    ring: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop",
    necklace: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
    bracelet: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=400&fit=crop",
    earrings: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
  },

  // Pexels images (free to use)
  lifestyle: {
    hero: "https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?w=1920&h=1080&fit=crop",
    wearing: "https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?w=800&h=600&fit=crop",
  },

  // Your own hosted images
  brand: {
    logo: "https://your-domain.com/images/logo.svg",
    certificate: "https://your-domain.com/images/certificate.jpg",
  },
}

// Next.js config for external images
export const nextImageDomains = ["images.unsplash.com", "images.pexels.com", "your-domain.com"]
