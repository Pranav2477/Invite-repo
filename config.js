// ============================================
// HINDU WEDDING INVITATION CONFIGURATION
// ============================================
// Edit this file to customize your wedding invitation
// Simply change the values below - no coding knowledge required!

const weddingConfig = {
  // ============================================
  // COUPLE INFORMATION
  // ============================================
  couple: {
    groom: {
      firstName: "Pranav",
      fullName: "Pranav Baskaran",
      fatherName: "Shri Baskaran R",
      motherName: "Smt. Gayathri B "
    },
    bride: {
      firstName: "Hemamalini ",
      fullName: "HemaMalini Venkatesan",
      fatherName: "Shri Venkatesan",
      motherName: "Smt. Jayalakshmi Venkatesan"
    }
  },

  // ============================================
  // WEDDING DATE & TIME (Muhurat)
  // ============================================
  wedding: {
    date: "2026-06-15", // Format: YYYY-MM-DD (used for countdown)
    displayDate: "Sunday, 15th June 2026", // How the date appears on the page
    receptionTime: "7:00 PM onwards",
    ceremonyTime: "Muhurat: 9:30 AM - 11:00 AM"
  },

  // ============================================
  // VENUE INFORMATION
  // ============================================
  venue: {
    reception: {
      name: "Shree Ganesh Kalyana Mandapam",
      address: "123 MG Road, Jayanagar, Bangalore 560041",
      mapLink: "https://maps.app.goo.gl/wN4D49NJh2ezFxGF8" // Replace with your actual Google Maps link
    },
    ceremony: {
      name: "Shree Lakshmi Narayan Temple",
      address: "456 Temple Street, Malleswaram, Bangalore 560003",
      mapLink: "hhttps://maps.app.goo.gl/wN4D49NJh2ezFxGF8" // Replace with your actual Google Maps link
    }
  },

  // ============================================
  // WELCOME MESSAGE
  // ============================================
  message: {
    welcome: "🕉️ Om Shri Ganeshaya Namah 🕉️",
    blessing: "With the divine blessings of Lord Ganesha and Goddess Lakshmi",
    invitation: "We are delighted to invite you and your family to the auspicious occasion of our wedding ceremony. Your presence and blessings will add joy to our special day and make it even more memorable. We seek your good wishes as we embark on this sacred journey of togetherness.",
    closing: "With warm regards and blessings,",
    signOff: "Pranav & Hemamalini Families"
  },

  // ============================================
  // PHOTO GALLERY
  // ============================================
  // Add your photo filenames here (place photos in the 'images' folder)
  gallery: {
    photos: [
      "images/ganesh.jpg",
      "images/lakshmi.jpg",
      "images/photo1.jpg",
      "images/photo2.jpg",
      "images/photo3.jpg",
      "images/photo4.jpg"
    ]
  },

  // ============================================
  // THEME COLORS (Light & Minimal Indian Wedding)
  // ============================================
  // Customize your color scheme (use any valid CSS color)
  theme: {
    primary: "#D4A574",      // Soft Gold - Elegant and warm
    secondary: "#E8B4B8",    // Blush Pink - Soft and romantic
    accent: "#C9A86A",       // Antique Gold - Traditional elegance
    background1: "#FFF8F0",  // Cream/Ivory - Light and clean
    background2: "#FFF5EB"   // Warm white - Subtle warmth
  }
};

// Don't edit below this line
if (typeof module !== 'undefined' && module.exports) {
  module.exports = weddingConfig;
}
