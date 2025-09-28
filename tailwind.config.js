/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "blue-zodiac": "var(--blue-zodiac)",
        wwwredbubblecomkoromiko: "var(--wwwredbubblecomkoromiko)",
      },
      fontFamily: {
        "DM-sans-9pt-regular": "var(--DM-sans-9pt-regular-font-family)",
        "DM-sans-9pt-regular-strikethrough":
          "var(--DM-sans-9pt-regular-strikethrough-font-family)",
        "DM-sans-9pt-regular-title":
          "var(--DM-sans-9pt-regular-title-font-family)",
        "DM-sans-9pt-regular-upper":
          "var(--DM-sans-9pt-regular-upper-font-family)",
        "DM-sans-bold": "var(--DM-sans-bold-font-family)",
        "DM-sans-bold-upper": "var(--DM-sans-bold-upper-font-family)",
        "semantic-heading-1": "var(--semantic-heading-1-font-family)",
        "semantic-heading-3": "var(--semantic-heading-3-font-family)",
        "semantic-heading-4": "var(--semantic-heading-4-font-family)",
        "semantic-heading-5": "var(--semantic-heading-5-font-family)",
        "semantic-heading-6": "var(--semantic-heading-6-font-family)",
        "semantic-input": "var(--semantic-input-font-family)",
        "semantic-item": "var(--semantic-item-font-family)",
        "semantic-link": "var(--semantic-link-font-family)",
        "semantic-link-underline": "var(--semantic-link-underline-font-family)",
        "semantic-link-upper": "var(--semantic-link-upper-font-family)",
        "semantic-strong": "var(--semantic-strong-font-family)",
        "stickerapp-com-noto-sans-black":
          "var(--stickerapp-com-noto-sans-black-font-family)",
        "stickerapp-com-noto-sans-bold":
          "var(--stickerapp-com-noto-sans-bold-font-family)",
        "stickerapp-com-noto-sans-display-extrabold":
          "var(--stickerapp-com-noto-sans-display-extrabold-font-family)",
        "stickerapp-com-noto-sans-display-regular":
          "var(--stickerapp-com-noto-sans-display-regular-font-family)",
        "stickerapp-com-noto-sans-display-semibold":
          "var(--stickerapp-com-noto-sans-display-semibold-font-family)",
        "stickerapp-com-semantic-button":
          "var(--stickerapp-com-semantic-button-font-family)",
        "stickerapp-com-semantic-heading-1":
          "var(--stickerapp-com-semantic-heading-1-font-family)",
        "stickerapp-com-semantic-heading-2":
          "var(--stickerapp-com-semantic-heading-2-font-family)",
        "stickerapp-com-semantic-heading-3":
          "var(--stickerapp-com-semantic-heading-3-font-family)",
        "stickerapp-com-semantic-heading-3-upper":
          "var(--stickerapp-com-semantic-heading-3-upper-font-family)",
        "stickerapp-com-semantic-heading-4":
          "var(--stickerapp-com-semantic-heading-4-font-family)",
        "stickerapp-com-semantic-input":
          "var(--stickerapp-com-semantic-input-font-family)",
        "stickerapp-com-semantic-item":
          "var(--stickerapp-com-semantic-item-font-family)",
        "stickerapp-com-semantic-label":
          "var(--stickerapp-com-semantic-label-font-family)",
        "stickerapp-com-semantic-link":
          "var(--stickerapp-com-semantic-link-font-family)",
        "stickerapp-com-semantic-link-underline":
          "var(--stickerapp-com-semantic-link-underline-font-family)",
        "stickerapp-com-semantic-options":
          "var(--stickerapp-com-semantic-options-font-family)",
        "stickerapp-com-semantic-strong":
          "var(--stickerapp-com-semantic-strong-font-family)",
        "www-redbubble-com-inter-bold":
          "var(--www-redbubble-com-inter-bold-font-family)",
        "www-redbubble-com-inter-regular":
          "var(--www-redbubble-com-inter-regular-font-family)",
        "www-redbubble-com-roboto-bold":
          "var(--www-redbubble-com-roboto-bold-font-family)",
        "www-redbubble-com-roboto-regular":
          "var(--www-redbubble-com-roboto-regular-font-family)",
        "www-redbubble-com-roboto-regular-underline":
          "var(--www-redbubble-com-roboto-regular-underline-font-family)",
        "www-redbubble-com-roboto-semibold":
          "var(--www-redbubble-com-roboto-semibold-font-family)",
        "www-redbubble-com-roboto-semibold-underline":
          "var(--www-redbubble-com-roboto-semibold-underline-font-family)",
        "www-redbubble-com-semantic-button":
          "var(--www-redbubble-com-semantic-button-font-family)",
        "www-redbubble-com-semantic-del":
          "var(--www-redbubble-com-semantic-del-font-family)",
        "www-redbubble-com-semantic-del-strikethrough":
          "var(--www-redbubble-com-semantic-del-strikethrough-font-family)",
        "www-redbubble-com-semantic-heading-1":
          "var(--www-redbubble-com-semantic-heading-1-font-family)",
        "www-redbubble-com-semantic-heading-2":
          "var(--www-redbubble-com-semantic-heading-2-font-family)",
        "www-redbubble-com-semantic-heading-3":
          "var(--www-redbubble-com-semantic-heading-3-font-family)",
        "www-redbubble-com-semantic-heading-5":
          "var(--www-redbubble-com-semantic-heading-5-font-family)",
        "www-redbubble-com-semantic-heading-6":
          "var(--www-redbubble-com-semantic-heading-6-font-family)",
        "www-redbubble-com-semantic-item":
          "var(--www-redbubble-com-semantic-item-font-family)",
        "www-redbubble-com-semantic-label":
          "var(--www-redbubble-com-semantic-label-font-family)",
        "www-redbubble-com-semantic-link":
          "var(--www-redbubble-com-semantic-link-font-family)",
        "www-redbubble-com-semantic-link-underline":
          "var(--www-redbubble-com-semantic-link-underline-font-family)",
        "www-redbubble-com-semantic-options":
          "var(--www-redbubble-com-semantic-options-font-family)",
        "www-redbubble-com-semantic-strong":
          "var(--www-redbubble-com-semantic-strong-font-family)",
        "www-vinylstatus-com-hiragino-sans-w0":
          "var(--www-vinylstatus-com-hiragino-sans-w0-font-family)",
        "www-vinylstatus-com-inter-bold":
          "var(--www-vinylstatus-com-inter-bold-font-family)",
        "www-vinylstatus-com-inter-medium":
          "var(--www-vinylstatus-com-inter-medium-font-family)",
        "www-vinylstatus-com-inter-regular":
          "var(--www-vinylstatus-com-inter-regular-font-family)",
        "www-vinylstatus-com-lato-black":
          "var(--www-vinylstatus-com-lato-black-font-family)",
        "www-vinylstatus-com-lato-black-upper":
          "var(--www-vinylstatus-com-lato-black-upper-font-family)",
        "www-vinylstatus-com-lato-bold":
          "var(--www-vinylstatus-com-lato-bold-font-family)",
        "www-vinylstatus-com-lucida-grande-regular":
          "var(--www-vinylstatus-com-lucida-grande-regular-font-family)",
        "www-vinylstatus-com-open-sans-bold":
          "var(--www-vinylstatus-com-open-sans-bold-font-family)",
        "www-vinylstatus-com-open-sans-extrabold":
          "var(--www-vinylstatus-com-open-sans-extrabold-font-family)",
        "www-vinylstatus-com-open-sans-extrabold-upper":
          "var(--www-vinylstatus-com-open-sans-extrabold-upper-font-family)",
        "www-vinylstatus-com-open-sans-regular":
          "var(--www-vinylstatus-com-open-sans-regular-font-family)",
        "www-vinylstatus-com-open-sans-regular-title":
          "var(--www-vinylstatus-com-open-sans-regular-title-font-family)",
        "www-vinylstatus-com-roboto-bold":
          "var(--www-vinylstatus-com-roboto-bold-font-family)",
        "www-vinylstatus-com-roboto-medium":
          "var(--www-vinylstatus-com-roboto-medium-font-family)",
        "www-vinylstatus-com-roboto-regular":
          "var(--www-vinylstatus-com-roboto-regular-font-family)",
        "www-vinylstatus-com-semantic-button":
          "var(--www-vinylstatus-com-semantic-button-font-family)",
        "www-vinylstatus-com-semantic-button-title":
          "var(--www-vinylstatus-com-semantic-button-title-font-family)",
        "www-vinylstatus-com-semantic-button-upper":
          "var(--www-vinylstatus-com-semantic-button-upper-font-family)",
        "www-vinylstatus-com-semantic-heading-1":
          "var(--www-vinylstatus-com-semantic-heading-1-font-family)",
        "www-vinylstatus-com-semantic-heading-1-upper":
          "var(--www-vinylstatus-com-semantic-heading-1-upper-font-family)",
        "www-vinylstatus-com-semantic-heading-2":
          "var(--www-vinylstatus-com-semantic-heading-2-font-family)",
        "www-vinylstatus-com-semantic-heading-3":
          "var(--www-vinylstatus-com-semantic-heading-3-font-family)",
        "www-vinylstatus-com-semantic-heading-3-title":
          "var(--www-vinylstatus-com-semantic-heading-3-title-font-family)",
        "www-vinylstatus-com-semantic-heading-4":
          "var(--www-vinylstatus-com-semantic-heading-4-font-family)",
        "www-vinylstatus-com-semantic-heading-5":
          "var(--www-vinylstatus-com-semantic-heading-5-font-family)",
        "www-vinylstatus-com-semantic-heading-5-title":
          "var(--www-vinylstatus-com-semantic-heading-5-title-font-family)",
        "www-vinylstatus-com-semantic-heading-6":
          "var(--www-vinylstatus-com-semantic-heading-6-font-family)",
        "www-vinylstatus-com-semantic-input":
          "var(--www-vinylstatus-com-semantic-input-font-family)",
        "www-vinylstatus-com-semantic-item":
          "var(--www-vinylstatus-com-semantic-item-font-family)",
        "www-vinylstatus-com-semantic-label":
          "var(--www-vinylstatus-com-semantic-label-font-family)",
        "www-vinylstatus-com-semantic-label-strikethrough":
          "var(--www-vinylstatus-com-semantic-label-strikethrough-font-family)",
        "www-vinylstatus-com-semantic-link":
          "var(--www-vinylstatus-com-semantic-link-font-family)",
        "www-vinylstatus-com-semantic-link-underline":
          "var(--www-vinylstatus-com-semantic-link-underline-font-family)",
        "www-vinylstatus-com-semantic-link-upper":
          "var(--www-vinylstatus-com-semantic-link-upper-font-family)",
        "www-vinylstatus-com-semantic-small":
          "var(--www-vinylstatus-com-semantic-small-font-family)",
        "www-vinylstatus-com-semantic-video":
          "var(--www-vinylstatus-com-semantic-video-font-family)",
        "www-vinylstatus-com-trebuchet-MS-bold":
          "var(--www-vinylstatus-com-trebuchet-MS-bold-font-family)",
      },
    },
  },
  plugins: [],
};
