export default {
  content: ["./index.html", "./src/**/*.{vue,js}"],
  theme: {
    extend: {
      fontFamily: {
        // High-end editorial serif
        display: ['"Cormorant Garamond"', "serif"],
        // Clean, round, modern sans-serif
        sans: ["Outfit", "sans-serif"],
        body: ["Outfit", "sans-serif"],
      },
      colors: {
        ivory: "#fffcfb", // Lighter, fresher base
        pearl: "#fcf6f5", // Gentle off-white with a hint of pink
        blush: "#f4d5d1", // Soft, creamy pink
        coral: "#f29c93", // Muted, feminine coral
        rosegold: "#e8a598", // The new signature rosegold
        botanical: "#8da890", // Softer, sage-like green
        ink: "#2c2423", // Warmer, softer dark brown/charcoal
        mink: "#8e807d", // Warm, muted taupe for secondary text
      },
      boxShadow: {
        // Delicate, rose-gold tinted shadows replacing harsh dark greys
        luxury: "0 20px 60px -15px rgba(232, 165, 152, 0.15)",
        glow: "0 18px 50px rgba(232, 165, 152, 0.35)",
      },
      backgroundImage: {
        // A breathtaking, iridescent glowing gradient for large background areas
        "soft-radial":
          "radial-gradient(circle at 15% 15%, rgba(244, 213, 209, 0.4), transparent 35rem), radial-gradient(circle at 85% 85%, rgba(232, 165, 152, 0.2), transparent 35rem), linear-gradient(135deg, #fffcfb 0%, #fcf6f5 100%)",
      },
    },
  },
  plugins: [],
};
