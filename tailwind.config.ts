/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        secondaryBlue: "#062E71",
        secondaryBlueLight: "#1F4E9C",
        secondaryBlueDark: "#0F2B59",
        lightGrey: "#D1D5EF",
        third: "var(--third)",
        accent: "var(--accent)",
        background: "var(--background)",
        primary: {
          DEFAULT: "var(--primary)",
          600: "var(--primary-600)",
          800: "var(--primary-800)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
        },
        dark: {
          DEFAULT: "var(--dark)",
        },
        light: {
          DEFAULT: "var(--light)",
        },
      },
      fontSize: {
        base: "15px",
        lg: "16px",
        xl: "17px",
        "2xl": "19px",
        "3xl": "22px",
        "4xl": "26px",
        "5xl": "39px",
      },
      fontWeight: {
        thin: 300,
        normal: 400,
        semiBold: 600,
        bold: 700,
      },

      boxShadow: {
        base: "0px 0px 15px 0px rgba(0, 0, 0, 0.07)",
        card: "0px 0px 20px 0px rgba(0, 0, 0, 0.12)",
      },

      backgroundImage: {
        banner: "url('/static/background/onlymen_social_bandeau.jpg')",
        bannerMobile:
          "url('/static/background/onlymen_social_bandeau_mobiles.png')",
        footerMobile:
          "url('/static/background/onlymen_social_bandeau_mobiles.png')",
        footer: "url('/static/background/onlymen_social_bandeau_footer.jpg')",
        "background-blue": "url('/static/background/background-bleu.png')",
      },
    },
  },
  plugins: [require("daisyui")],

  daisyui: {
    themes: false, // false: only light + dark | true: all themes | array: specific themes like this ["light", "dark", "cupcake"]
    darkTheme: "light", // name of one of the included themes for dark mode
    base: true, // applies background color and foreground color for root element by default
    styled: true, // include daisyUI colors and design decisions for all components
    utils: true, // adds responsive and modifier utility classes
    prefix: "", // prefix for daisyUI classnames (components, modifiers and responsive class names. Not colors)
    logs: true, // Shows info about daisyUI version and used config in the console when building your CSS
    themeRoot: ":root", // The element that receives theme color CSS variables
  },
};
