module.exports = {
  content: [`./src/**/*.{js,ts,jsx,tsx}`],
  theme: {
    extend: {
      borderWidth: {
        1: `1px`,
      },
      height: {
        "27rem": `27rem`,
        "89vh": `89vh`,
      },
      width: {},
      fontFamily: {
        korataki: [`Korataki-Regular`, `sans-serif`],
      },
      backgroundColor: {
        background: `#000`,
        primary: `#0C0F10`,
        secondary: `#23252b`,
        card: `#23252bb3`,
        active: `#2d333b`,
        cardDark: `#1C183D`,
        purpleLight: `#8256d0`,
        pink: `#ea4de2`,
        purple: `#3B3497`,
        inputbg: `#1A1F24`,
        danger: `#f87171`,
      },
      borderColor: {
        primary: `#444c56`,
        danger: `#f87171`,
      },
      colors: {
        white: `#F9F9F9`,
        purpleLight: `#8256d0`,
        grayLight: `#2d333b`,
        pink: `#ea4de2`,
        purple: `#3B3497`,
        danger: `#f87171`,
      },
      animation: {
        "height-in": `height-in 0.3s cubic-bezier(0.4, 0, 0.2, 1)`,
        "height-out": `height-out 0.3s cubic-bezier(0.4, 0, 0.2, 1)`,
        "fade-in": `fade-in 700ms ease-in forwards`,
      },
      keyframes: {
        "height-in": {
          "0%": {
            height: `0`,
          },
          "100%": {
            height: `100%`,
          },
        },
        "height-out": {
          "0%": {
            height: `100%`,
          },
          "100%": {
            height: `0`,
          },
        },
        "fade-in": {
          "0%": {
            opacity: `0`,
          },
          "100%": {
            opacity: `1`,
          },
        },
      },
      textColor: {
        primary: `#89898A`,
        grayLight: `#2d333b`,
        secondary: `#adbac7`,
        blue: `#178FFF`,
      },
      fontSize: {},
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
