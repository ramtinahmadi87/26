/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  
  theme: {

    
    extend: {

      
      colors:{
        orenge1:'rgba(247, 118, 61, 1)',
        orenge2: 'rgba(247, 118, 61, 0.13)',
        orenge3:'rgba(247, 118, 61, 1)',
        black1:'rgba(0, 0, 0, 0.26)',
        blue1:'rgba(81, 36, 196, 1)',
        gray1:'rgba(242, 242, 242, 1)',
        bule2:'rgba(224, 245, 255, 1)',
        blue3:'rgba(224, 245, 255, 0.31)',
        bule4:'rgba(81, 36, 196, 0.04)',
        blue5:'rgba(224, 245, 255, 0.31)',
        green1: 'rgba(121, 175, 121, 1)',
        green2:'rgba(81, 155, 194, 1)',
        gray2:'rgba(226, 226, 226, 1)'
      }

    },
  },
  plugins: [],
}