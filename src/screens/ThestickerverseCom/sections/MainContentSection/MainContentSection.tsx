import React from "react";
import { Link } from "react-router-dom";

const productCategories = [
  {
    id: 1,
    title: "Custom Stickers >",
    image: "/img/component-1-6.svg",
    link: null,
    isImageComponent: true
  },
  {
    id: 2,
    title: "Social Media Stickers >",
    image: "/img/group.png",
    link: "/thestickerverseu46comu47socialmediachoose",
    isImageComponent: false,
    additionalImages: ["/img/rectangle.png", "/img/rectangle-1.png"]
  },
  {
    id: 3,
    title: "Stickerverse >",
    image: "/img/component-1-7.svg",
    link: "/stickerstore",
    isImageComponent: true
  },
  {
    id: 4,
    title: "Custom T-shirts >",
    image: "/img/custom-t-shirts.png",
    link: null,
    isImageComponent: false,
    isBackgroundImage: true
  }
];

const heroFeatures = [
  {
    id: 1,
    icon: "/img/vector-5.svg",
    text: "Printed to last"
  },
  {
    id: 2,
    icon: "/img/vector-5.svg",
    text: "900,000+ Customers Served"
  },
  {
    id: 3,
    icon: "/img/vector-5.svg",
    text: "Fast Turnaround"
  }
];

const qualityFeatures = [
  {
    id: 1,
    icon: "/img/durability-icon-2.png",
    title: "Built To Last",
    description: "They can withstand various weather conditions, UV exposure, and frequent handling without fading or peeling."
  },
  {
    id: 2,
    icon: "/img/quality-icon-2.png",
    title: "DESIGNED YOUR WAY",
    description: "From vibrant colors to intricate designs, vinyl stickers can be tailored to suit any purpose or branding need."
  },
  {
    id: 3,
    icon: "/img/component-1-8.svg",
    title: "EYE-CATCHING",
    description: "Vinyl stickers boast vibrant, eye-catching graphics that make your designs pop."
  }
];

const whyChooseFeatures = [
  {
    id: 1,
    icon: "/img/durability.png",
    title: "Durability",
    description: "They can withstand various weather conditions, UV exposure, and frequent handling without fading or peeling."
  },
  {
    id: 2,
    icon: "/img/versatility-1.png",
    title: "Versatility",
    description: "From vibrant colors to intricate designs, vinyl stickers can be tailored to suit any purpose or branding need."
  },
  {
    id: 3,
    icon: "/img/vibrant-graphics-1.png",
    title: "Vibrant Graphics",
    description: "Vinyl stickers boast vibrant, eye-catching graphics that make your designs pop."
  },
  {
    id: 4,
    icon: "/img/premium-quality-1.png",
    title: "Premium Quality",
    description: "We source our materials from trusted suppliers and ensure that each product meets rigorous standards for durability and performance."
  },
  {
    id: 5,
    icon: "/img/quick-turnaround-time-1.png",
    title: "Quick Turnaround Time",
    description: "We understand the importance of timely delivery, which is why we offer a quick turnaround time on all orders."
  },
  {
    id: 6,
    icon: "/img/worldwide-shipping-1.png",
    title: "Worldwide Shipping",
    description: "Whether you're in the heart of a bustling city or a remote rural area, we'll ensure that your vinyl stickers reach you in a timely manner."
  }
];

const bestSellingStickers = [
  {
    id: 1,
    title: "Custom Printed Die Cut stickers",
    image: "/img/component-1-10.svg",
    isComponent: true
  },
  {
    id: 2,
    title: "Custom Round Stickers",
    image: "/img/component-1-11.svg",
    isComponent: true
  },
  {
    id: 3,
    title: "Custom Instagram username Stickers / Decals",
    image: "/img/custom-instagram-username-stickers-decals.png",
    isComponent: false
  },
  {
    id: 4,
    title: "Custom Instagram Social stickers / Decals - Color logo",
    image: "/img/custom-instagram-social-stickers-decals-color-logo.png",
    isComponent: false
  },
  {
    id: 5,
    title: "Custom Holographic stickers",
    image: "/img/component-1-12.svg",
    isComponent: true
  },
  {
    id: 6,
    title: "Custom Text Vinyl Lettering stickers / Decals",
    image: "/img/custom-text-vinyl-lettering-stickers-decals.png",
    isComponent: false
  }
];

const customerReviews = [
  {
    id: 1,
    name: "Angela S.",
    title: "Precision Prints, Impressive Turnaround!",
    description: "Vinyl Status helps me deliver top-quality products to my customers. The easy-to-use platform, fast shipping, and reliable customer service make Vinyl Status my go-to choice for vinyl stickers.",
    image: "/img/angela-s-s-sticker-application.png",
    rating: 5
  },
  {
    id: 2,
    name: "Jordan L.",
    title: "Quality and Affordability Combined!",
    description: "I've tried several vinyl sticker services in the past, but none compare to Vinyl Status. The customization options are endless, allowing me to create unique stickers for my personal projects.",
    image: "/img/jordan-l-s-sticker-application.png",
    rating: 5
  },
  {
    id: 3,
    name: "Jamie M.",
    title: "Stunning Designs Made Easy!",
    description: "The quality is outstanding, and the turnaround time is impressive. I highly recommend Vinyl Status to anyone looking for top-notch vinyl stickers.",
    image: "/img/jamie-m-s-sticker-application.png",
    rating: 5
  }
];

const carDecalProducts = [
  {
    id: 1,
    title: "Custom Vinyl Lettering - Decals",
    image: "/img/custom-vinyl-lettering-decals.png"
  },
  {
    id: 2,
    title: "Custom Windshield Banners - Decals",
    image: "/img/custom-windshield-banners-decals.png"
  },
  {
    id: 3,
    title: "Custom YouTube Name Social - Decals",
    image: "/img/custom-youtube-name-social-decals.png"
  },
  {
    id: 4,
    title: "Custom TikTok Name Social - Decals",
    image: "/img/custom-tiktok-name-social-decals.png"
  }
];

const commitmentFeatures = [
  {
    id: 1,
    icon: "/img/quality-assurance.png",
    title: "Quality Assurance",
    description: "Expect vibrant colors and precise detail in every print."
  },
  {
    id: 2,
    icon: "/img/innovation-at-its-core.png",
    title: "Innovation at Its Core",
    description: "We employ cutting-edge technology for advanced printing solutions."
  },
  {
    id: 3,
    icon: "/img/customer-centric-approach.png",
    title: "Customer-Centric Approach",
    description: "Count on exceptional service and support every step of the way."
  }
];

const howItWorksSteps = [
  {
    id: 1,
    title: "Choose your product",
    description: "Select from our diverse range of products, tailored to suit your sticker needs and preferences.",
    icon: "/img/choose-your-product.png",
    backgroundImage: "/img/image-4.png"
  },
  {
    id: 2,
    title: "Upload your designs or Use Ours",
    description: "Complete your order with ease, knowing that our streamlined process ensures efficiency and convenience.",
    icon: "/img/upload-your-designs-or-use-ours.png",
    backgroundImage: "/img/image-1.png"
  },
  {
    id: 3,
    title: "Finalize your order",
    description: "Complete your order with ease, knowing that our streamlined process ensures efficiency and convenience.",
    icon: "/img/finalize-your-order.png",
    backgroundImage: "/img/image-2.png"
  },
  {
    id: 4,
    title: "KAPOW!!",
    description: "Experience the thrill of seeing your designs come to life! Admire your stunning new artwork and share your creations with the world.",
    icon: "/img/kapow.png",
    backgroundImage: "/img/image-3.png"
  }
];

const reviewVideos = [
  {
    id: 1,
    image: "/img/review-poster-1-webp.png"
  },
  {
    id: 2,
    image: "/img/review-poster-2-webp.png"
  },
  {
    id: 3,
    image: "/img/review-poster-3-webp.png"
  },
  {
    id: 4,
    image: "/img/review-poster-4-webp.png"
  },
  {
    id: 5,
    image: "/img/review-poster-5-webp.png"
  },
  {
    id: 6,
    image: "/img/review-poster-6-webp.png"
  }
];

const marqueeItems = [
  {
    id: 1,
    icon: "/img/quality-vinyl.png",
    text: "Quality Vinyl"
  },
  {
    id: 2,
    icon: "/img/custom-stickers.png",
    text: "Custom Stickers"
  },
  {
    id: 3,
    icon: "/img/fast-turnaround.png",
    text: "Fast Turnaround"
  }
];

export const MainContentSection = (): JSX.Element => {
  const renderStars = (rating: number) => {
    return Array.from({ length: rating }, (_, index) => (
      <div key={index} className="inline-flex flex-col items-start pl-0 pr-1 py-0 relative flex-[0_0_auto]">
<div className="relative w-fit mt-[-1.00px] [font-family:'Hiragino_Sans-W0',Helvetica] font-normal text-[#fdc700] text-lg tracking-[0] leading-7 whitespace-nowrap flex items-center justify-center">
★
        </div>
</div>
));
  };

  const renderVideoControls = () => (
    <>
<div className="inline-flex flex-col items-end absolute left-12 bottom-0">
<div className="relative w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-video font-[number:var(--www-vinylstatus-com-semantic-video-font-weight)] text-white text-[length:var(--www-vinylstatus-com-semantic-video-font-size)] text-right tracking-[var(--www-vinylstatus-com-semantic-video-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-video-line-height)] whitespace-nowrap flex items-center justify-center [font-style:var(--www-vinylstatus-com-semantic-video-font-style)]">
0:00
        </div>
</div>
<div className="absolute top-0 left-4 w-8 h-12 flex">
<div className="w-12 -ml-4 flex">
<div className="flex flex-1 w-12 relative flex-col h-12 items-start">
<div className="flex flex-col w-12 h-12 items-center justify-center p-3.5 relative">
<img className="relative w-5 h-5" alt="Play" src="/img/component-1-13.svg" />
</div>
</div>
</div>
</div>
</>
);

  return (
    <div className="relative w-[1713px] h-[8483.37px] bg-white">
{/* Product Categories Section */}
      <div className="items-start gap-10 px-4 py-0 top-[914px] flex flex-col w-full absolute left-0">
<div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
<p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[42px] text-center tracking-[0] leading-[50px]">
Create Your Custom Stickers &amp; T-shirts
          </p>
</div>
<div className="flex flex-wrap items-start justify-center gap-[0px_20px] relative self-stretch w-full flex-[0_0_auto]">
{productCategories.map((category) => (
            <div key={category.id} className="inline-flex flex-col items-start relative self-stretch flex-[0_0_auto]">
<div className="w-[300px] items-start p-[23px] flex-[0_0_auto] rounded-3xl border-[3px] border-solid border-[#697282] flex flex-col relative">
<div className="flex items-start justify-center relative self-stretch w-full flex-[0_0_auto]">
{category.link ? (
                    <Link
                      className="flex flex-col max-w-[200px] w-[200px] items-start relative self-stretch"
                      to={category.link}
                    >
{category.isImageComponent ? (
                        <div className="flex flex-col w-[200px] h-[200px] items-center justify-center relative">
<img
                            className="relative w-[200px] h-[200px]"
                            alt="Component"
                            src={category.image}
                          />
</div>
) : category.additionalImages ? (
                        <div className="flex flex-col w-[200px] h-[199.02px] items-center justify-center p-0 relative">
<div className="relative w-[200px] h-[199.02px] overflow-hidden">
<img
                              className="absolute w-[85.21%] h-[75.57%] top-[15.31%] left-[9.43%]"
                              alt="Group"
                              src={category.image}
                            />
{category.additionalImages.map((img, index) => (
                              <img
                                key={index}
                                className={index === 0 ? "absolute w-[100.54%] h-[101.48%] top-0 left-0" : "absolute w-[80.43%] h-[88.01%] top-0 left-0"}
                                alt="Rectangle"
                                src={img}
                              />
))}
                          </div>
</div>
) : (
                        <div className="relative max-w-[200px] w-[200px] self-stretch bg-[url(/img/custom-t-shirts.png)] bg-cover bg-[50%_50%]" />
)}
                    </Link>
) : (
                    <div className="max-w-[200px] w-[200px] self-stretch flex flex-col items-start relative">
{category.isBackgroundImage ? (
                        <div className="relative max-w-[200px] w-[200px] self-stretch bg-[url(/img/custom-t-shirts.png)] bg-cover bg-[50%_50%]" />
) : (
                        <div className="flex flex-col w-[200px] h-[200px] items-center justify-center relative">
<img
                            className="relative w-[200px] h-[200px]"
                            alt="Component"
                            src={category.image}
                          />
</div>
)}
                    </div>
)}
                </div>
<div className="flex flex-col items-start pt-2 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
<div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
<div className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-black text-xl text-center tracking-[0] leading-7">
{category.title}
                    </div>
</div>
</div>
</div>
</div>
))}
        </div>
</div>
{/* Hero Section */}
      <div className="items-start px-[344.5px] py-32 top-px overflow-hidden [background:radial-gradient(50%_50%_at_50%_50%,rgba(23,0,214,0.67)_100%,rgba(214,85,0,1)_100%)] flex flex-col w-full absolute left-0">
<div className="absolute w-full h-full top-[20.71%] left-0">
<div className="absolute top-[-120px] left-[150px] w-[195px] h-44 rotate-[-2.00deg] bg-[url(/img/cool-sticker.png)] bg-cover bg-[50%_50%]" />
<div className="absolute top-[125px] left-[75px] w-[180px] h-[204px] rotate-[-2.00deg] bg-[url(/img/smile-pink-sticker.png)] bg-cover bg-[50%_50%]" />
<div className="absolute left-[250px] bottom-[125px] w-40 h-28 bg-[url(/img/smile-sticker.png)] bg-cover bg-[50%_50%]" />
<div className="absolute top-[-130px] right-[175px] w-[185px] h-[155px] bg-[url(/img/shine-sticker.png)] bg-cover bg-[50%_50%]" />
<div className="absolute top-[100px] right-[100px] w-36 h-[201px] bg-[url(/img/finger-sticker.png)] bg-cover bg-[50%_50%]" />
<div className="absolute right-[200px] bottom-[125px] w-[210px] h-[146px] bg-[url(/img/peace-sticker.png)] bg-cover bg-[50%_50%]" />
</div>
<div className="flex flex-col max-w-screen-lg items-center gap-3 px-6 py-0 relative w-full flex-[0_0_auto]">
<div className="flex flex-col items-center px-1 py-0 relative self-stretch w-full flex-[0_0_auto]">
<p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [text-shadow:5px_5px_0px_#000000] [font-family:'Arial-Bold',Helvetica] font-bold text-white text-[51px] text-center tracking-[0] leading-[65px]">
Custom Products. Designed By You.
              <br />
Built By Us.
            </p>
</div>
<div className="flex flex-col max-w-xl w-[576px] items-center relative flex-[0_0_auto]">
<p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-base text-center tracking-[0] leading-6">
Enjoy easy online ordering with free proofs, express 2-4 day
              shipping, and free
              <br />
shipping. High-quality customization made simple and hassle-free!
            </p>
</div>
<div className="flex flex-wrap items-center justify-center gap-[0px_40px] pt-2 pb-0 px-4 relative self-stretch w-full flex-[0_0_auto]">
{heroFeatures.map((feature) => (
              <div key={feature.id} className="inline-flex items-center gap-3 relative flex-[0_0_auto]">
<div className="relative w-[22px] h-[19px]">
<img
                    className="absolute w-[95.45%] h-[100.00%] top-0 left-[2.27%]"
                    alt="Vector"
                    src={feature.icon}
                  />
</div>
<div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
<div className="relative flex items-center justify-center w-fit mt-[-1.00px] [text-shadow:2px_2px_0px_#000000] [font-family:'Inter',Helvetica] font-bold text-white text-sm text-center tracking-[1.68px] leading-5 whitespace-nowrap">
{feature.text}
                  </div>
</div>
</div>
))}
          </div>
<div className="flex flex-col items-center gap-4 pt-3 pb-0 px-4 relative self-stretch w-full flex-[0_0_auto]">
<div className="inline-flex px-16 py-5 rounded-[16777200px] items-center justify-center relative flex-[0_0_auto] bg-[#f97805] shadow-[0px_1px_2px_#0000000d]">
<div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white text-2xl text-center tracking-[0] leading-8 whitespace-nowrap flex items-center justify-center">
Shop Now
              </div>
</div>
<div className="flex items-center justify-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
<div className="flex flex-col max-w-[944px] w-5 items-start relative">
<div className="flex flex-col w-5 h-[19.05px] items-center justify-center p-0 relative">
<div className="relative w-5 h-[19.05px]">
<img
                      className="absolute w-[85.12%] h-[89.38%] top-[5.31%] left-[7.44%]"
                      alt="Vector"
                      src="/img/vector-6.svg"
                    />
<img
                      className="absolute w-[91.67%] h-[96.25%] top-0 left-[4.17%]"
                      alt="Vector"
                      src="/img/vector-7.svg"
                    />
</div>
</div>
</div>
<div className="inline-flex flex-col items-center relative flex-[0_0_auto]">
<div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-sm text-center tracking-[0] leading-5 whitespace-nowrap">
101% Satisfaction Guaranteed
                </div>
</div>
</div>
</div>
</div>
</div>
{/* Quality Features Section */}
      <div className="items-start px-[70px] py-8 top-[618px] bg-black flex flex-col w-full absolute left-0">
<div className="relative self-stretch w-full h-[152.25px]">
{qualityFeatures.map((feature, index) => (
            <div key={feature.id} className={`flex flex-col w-[calc(100%_-_1070px)] h-full items-start gap-3 absolute top-0 ${index === 0 ? 'left-0' : index === 1 ? 'left-[535px]' : 'left-[1070px]'}`}>
<div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
<div className={`${index === 0 ? 'relative max-w-[503px] w-9 h-9 bg-[url(/img/durability-icon-2.png)] bg-cover bg-[50%_50%]' : index === 1 ? 'max-w-[503px] w-9 h-9 bg-[url(/img/quality-icon-2.png)] relative bg-cover bg-[50%_50%]' : 'flex flex-col max-w-[503px] w-9 h-9 items-start relative'}`}>
{index === 2 && (
                    <div className="flex flex-col w-9 h-9 items-center justify-center relative">
<img className="relative w-9 h-9" alt="Component" src={feature.icon} />
</div>
)}
                </div>
</div>
<div className="flex flex-col items-center gap-2 relative self-stretch w-full flex-[0_0_auto] mb-[-0.75px]">
<div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
<div className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-white text-xl text-center tracking-[0] leading-7">
{feature.title}
                  </div>
</div>
<div className="flex flex-col max-w-[235px] w-[235px] items-center relative flex-[0_0_auto]">
<p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-white text-sm text-center tracking-[0] leading-[22.8px]">
{feature.description.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
{line}
                        {i < feature.description.split('\n').length - 1 && <br />}
                      </React.Fragment>
))}
                  </p>
</div>
</div>
{index < 2 && <div className="absolute h-full top-0 -right-4 w-px bg-white" />}
            </div>
))}
        </div>
</div>
{/* Why Choose Vinyl Status Section */}
      <div className="items-center gap-5 px-[70px] py-10 top-[1366px] flex flex-col w-full absolute left-0">
<div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
<div className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-[#6ec1e4] text-[42px] text-center tracking-[0] leading-[50px]">
Why Choose Vinyl Status?
          </div>
</div>
<div className="flex flex-col w-[786.5px] items-center relative flex-[0_0_auto]">
<p className="w-fit [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm leading-5 whitespace-nowrap relative flex items-center justify-center mt-[-1.00px] text-center tracking-[0]">
At Vinyl Status, we stand out from the rest for six big reasons:
          </p>
</div>
<div className="relative max-w-screen-xl w-[1280px] h-[703px]">
<div className="absolute w-[calc(100%_-_80px)] top-0 left-10 h-[555px]">
{whyChooseFeatures.map((feature, index) => (
              <div key={feature.id} className={`flex flex-col w-[300px] ${index < 3 ? 'h-[calc(100%_-_308px)]' : 'h-[calc(100%_-_287px)]'} items-center p-4 absolute ${index < 3 ? 'top-0' : 'top-[287px]'} ${index === 0 || index === 3 ? 'left-[calc(50.00%_-_474px)]' : index === 1 || index === 4 ? 'left-[calc(50.00%_-_150px)]' : 'left-[calc(50.00%_+_174px)]'}`}>
<div className="flex flex-col w-[100px] h-[116px] items-start pt-0 pb-4 px-0 relative">
<div className="flex w-[100px] h-[100px] items-center justify-center relative">
<div className="relative flex-1 max-w-[100px] grow self-stretch bg-[url(/img/durability.png)] bg-cover bg-[50%_50%]" style={{backgroundImage: `url(${feature.icon})`}} />
</div>
</div>
<div className={`inline-flex flex-col min-w-[268px] items-start gap-2 relative flex-[0_0_auto] ${index >= 3 ? 'gap-[2.27e-13px]' : ''}`}>
<div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
<div className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-heading-6 font-[number:var(--www-vinylstatus-com-semantic-heading-6-font-weight)] text-[#101727] text-[length:var(--www-vinylstatus-com-semantic-heading-6-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-heading-6-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-heading-6-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-semantic-heading-6-font-style)]">
{feature.title}
                    </div>
</div>
<div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
<p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#495565] text-sm text-center tracking-[0] leading-[21px]">
{feature.description.split('\n').map((line, i) => (
                        <React.Fragment key={i}>
{line}
                          {i < feature.description.split('\n').length - 1 && <br />}
                        </React.Fragment>
))}
                    </p>
</div>
</div>
</div>
))}
          </div>
<div className="flex flex-col w-[calc(100%_-_80px)] items-center absolute top-[575px] left-10">
<div className="flex w-[450px] px-8 py-5 rounded-[100px] items-center justify-center relative flex-[0_0_auto] bg-[#f97805] shadow-[0px_1px_2px_#0000000d]">
<div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white text-2xl text-center tracking-[0] leading-8 whitespace-nowrap flex items-center justify-center">
Shop Vinyl Status
              </div>
</div>
</div>
<div className="flex w-[calc(100%_-_80px)] items-center justify-center gap-2 absolute top-[663px] left-10">
<div className="flex flex-col max-w-[1200px] w-5 items-start relative">
<div className="flex flex-col w-5 h-5 items-center justify-center relative">
<img
                  className="relative w-5 h-5"
                  alt="Component"
                  src="/img/component-1-149.svg"
                />
</div>
</div>
<div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
<div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm tracking-[0] leading-5 whitespace-nowrap">
101% Satisfaction Guaranteed
              </div>
</div>
</div>
</div>
</div>
{/* Best Selling Stickers Section */}
      <div className="items-center gap-5 top-[2299px] flex flex-col w-full absolute left-0">
<div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
<p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[42px] text-center tracking-[0] leading-[50px]">
Explore Our Best Selling Stickers
          </p>
</div>
<div className="flex flex-col w-[856.5px] items-center relative flex-[0_0_auto]">
<p className="w-fit [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm leading-5 whitespace-nowrap relative flex items-center justify-center mt-[-1.00px] text-center tracking-[0]">
Our vinyl products are crafted with precision and attention to
            detail, ensuring durability and vibrant colors that stand the test
            of time.
          </p>
</div>
<div className="flex flex-col items-start gap-5 pt-5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
<div className="relative self-stretch w-full h-[366px] z-[1] overflow-hidden">
<div className="flex w-[calc(100%_+_592px)] items-start justify-center relative -left-4">
{bestSellingStickers.map((sticker) => (
                <div key={sticker.id} className="flex flex-col items-start pl-6 pr-2 pt-2 pb-9 relative flex-1 self-stretch grow">
<div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
<div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
<div className="relative max-w-[250px] w-[250px] h-[250px] z-[1]">
{sticker.isComponent ? (
                          <div className="max-w-[1728px] w-full h-full rounded-[16777200px] overflow-hidden flex flex-col items-start relative">
<div className="flex flex-col w-[250px] h-[250px] items-center justify-center relative">
<img
                                className="relative w-[250px] h-[250px]"
                                alt="Component"
                                src={sticker.image}
                              />
</div>
</div>
) : (
                          <div className="h-full rounded-[16777200px] bg-cover bg-[50%_50%]" style={{backgroundImage: `url(${sticker.image})`}} />
)}
                      </div>
<div className="pt-4 pb-0 px-0 ml-[-0.50px] mr-[-0.50px] z-0 inline-flex flex-col items-start relative flex-[0_0_auto]">
<div className="inline-flex flex-col items-center px-[23.58px] py-0 relative flex-[0_0_auto]">
<div className="relative w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-heading-3-title font-[number:var(--www-vinylstatus-com-semantic-heading-3-title-font-weight)] text-neutral-950 text-[length:var(--www-vinylstatus-com-semantic-heading-3-title-font-size)] text-center tracking-[var(--www-vinylstatus-com-semantic-heading-3-title-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-heading-3-title-line-height)] flex items-center justify-center [font-style:var(--www-vinylstatus-com-semantic-heading-3-title-font-style)]">
{sticker.title.split('\n').map((line, i) => (
                              <React.Fragment key={i}>
{line}
                                {i < sticker.title.split('\n').length - 1 && <br />}
                              </React.Fragment>
))}
                          </div>
</div>
</div>
</div>
</div>
</div>
))}

              {/* Empty placeholders for layout */}
              <div className="flex flex-col items-start pl-6 pr-2 pt-2 pb-16 relative flex-1 self-stretch grow">
<div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
<div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
<div className="relative max-w-[250px] w-[250px] h-[250px] z-[1]" />
<div className="relative w-[241.7px] h-11 z-0" />
</div>
</div>
</div>
<div className="flex flex-col items-start pl-6 pr-2 pt-2 pb-16 relative flex-1 self-stretch grow">
<div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
<div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
<div className="relative max-w-[250px] w-[250px] h-[250px] z-[1]" />
<div className="relative w-[241.7px] h-11 z-0" />
</div>
</div>
</div>
</div>
</div>
<div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto] z-0">
<div className="flex w-[450px] items-center justify-center px-8 py-5 relative flex-[0_0_auto] bg-[#e06c2d] rounded-[100px] shadow-[0px_1px_2px_#0000000d]">
<div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white text-2xl text-center tracking-[0] leading-8 whitespace-nowrap flex items-center justify-center">
Custom Vinyl Stickers
              </div>
</div>
</div>
</div>
</div>
{/* Customer Reviews Section */}
      <div className="items-center gap-8 px-[70px] py-20 top-[2927px] bg-black flex flex-col w-full absolute left-0">
<div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
<p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white text-[42px] text-center tracking-[0] leading-[50px]">
Discover What Our Customers
            <br />
Have to Say
          </p>
</div>
<div className="relative w-[1152px] h-[423.74px] overflow-hidden">
<div className="flex w-[calc(100%_+_8px)] items-start justify-center relative -left-2">
{customerReviews.map((review) => (
              <div key={review.id} className="flex flex-col items-start justify-center pl-2 pr-1 py-0 relative flex-1 self-stretch grow">
<div className="flex flex-col h-[415.74px] items-start p-6 relative self-stretch w-full bg-[#101727] rounded-[14px]">
<div className="flex flex-col items-start pt-0 pb-4 px-0 relative self-stretch w-full flex-[0_0_auto] z-[1]">
<div className="relative self-stretch w-full h-[183.74px] rounded-[10px] bg-cover bg-[50%_50%]" style={{backgroundImage: `url(${review.image})`}} />
</div>
<div className="flex flex-col items-start relative flex-1 self-stretch w-full grow mt-[-2.27e-13px] z-0">
<div className="flex flex-col items-start pt-0 pb-3 px-0 relative self-stretch w-full flex-[0_0_auto]">
<div className="flex items-center justify-between pr-[5.68e-14px] pl-0 py-0 relative self-stretch w-full flex-[0_0_auto]">
<div className="inline-flex items-start flex-col relative flex-[0_0_auto]">
<div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-white text-lg tracking-[0] leading-7 whitespace-nowrap">
{review.name}
                          </div>
</div>
<div className="inline-flex items-center relative flex-[0_0_auto]">
{renderStars(review.rating)}
                        </div>
</div>
</div>
<div className="flex flex-col items-start pt-0 pb-2 px-0 relative self-stretch w-full flex-[0_0_auto]">
<div className="items-start flex flex-col relative self-stretch w-full flex-[0_0_auto]">
<div className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-white text-base tracking-[0] leading-6">
{review.title}
                        </div>
</div>
</div>
<div className="flex flex-col items-start relative flex-1 self-stretch w-full grow">
<p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#d0d5db] text-sm tracking-[0] leading-6">
{review.description.split('\n').map((line, i) => (
                          <React.Fragment key={i}>
{line}
                            {i < review.description.split('\n').length - 1 && <br />}
                          </React.Fragment>
))}
                      </p>
</div>
</div>
</div>
</div>
))}
          </div>
</div>
</div>
{/* Car Decals Section */}
      <div className="items-center gap-5 px-[70px] py-20 top-[3643px] flex flex-col w-full absolute left-0">
<div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
<p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[42px] text-center tracking-[0] leading-[50px]">
Decorate Your Cars With Vinyl Status
          </p>
</div>
<div className="flex flex-col w-[786.5px] items-center relative flex-[0_0_auto]">
<p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm text-center tracking-[0] leading-5">
Our vinyl products are crafted with precision and attention to
            detail, ensuring durability and vibrant colors that stand the test
            of
            <br />
time.
          </p>
</div>
<img
          className="relative w-[632px] h-[332px] object-cover"
          alt="Container"
          src="/img/container.svg"
        />
<div className="flex w-[1200px] items-start justify-center pt-9 pb-0 px-0 relative flex-[0_0_auto]">
{carDecalProducts.map((product) => (
            <div key={product.id} className="flex flex-col items-start pt-0.5 pb-[30px] px-0.5 relative flex-1 self-stretch grow">
<div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
<div className="flex flex-col items-center justify-center p-3 relative self-stretch w-full flex-[0_0_auto] rounded-[10px]">
<div className="relative max-w-[350px] w-full h-[272px] z-[1]">
<div className="h-full rounded-2xl bg-cover bg-[50%_50%]" style={{backgroundImage: `url(${product.image})`}} />
</div>
<div className="pt-3 pb-0 px-0 z-0 inline-flex flex-col items-start relative flex-[0_0_auto]">
<div className="inline-flex items-center flex-col relative flex-[0_0_auto]">
<p className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-medium text-neutral-950 text-lg text-center tracking-[0] leading-7 flex items-center justify-center">
{product.title.split(' - ').map((part, i) => (
                          <React.Fragment key={i}>
{part}
                            {i < product.title.split(' - ').length - 1 && <br />}
                          </React.Fragment>
))}
                      </p>
</div>
</div>
</div>
</div>
</div>
))}
        </div>
<div className="flex flex-col items-center pt-5 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
<div className="flex w-[450px] items-center justify-center px-8 py-5 relative flex-[0_0_auto] bg-[#e06c2d] rounded-[100px] shadow-[0px_1px_2px_#0000000d]">
<div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white text-2xl text-center tracking-[0] leading-8 whitespace-nowrap flex items-center justify-center">
Shop Decals
            </div>
</div>
</div>
</div>
{/* Commitment to Quality Section */}
      <div className="items-center gap-5 px-[70px] py-10 top-[4801px] flex flex-col w-full absolute left-0">
<div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
<p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[42px] text-center tracking-[0] leading-[50px]">
Vinyl Status: Our Commitment To Quality
          </p>
</div>
<div className="flex flex-col w-[786.5px] items-center relative flex-[0_0_auto]">
<p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm text-center tracking-[0] leading-5">
Our vinyl products are crafted with precision and attention to
            detail, ensuring
            <br />
durability and vibrant colors that stand the test of time.
          </p>
</div>
<div className="flex flex-col max-w-screen-xl w-[1280px] items-center gap-12 pt-9 pb-0 px-10 relative flex-[0_0_auto]">
<div className="flex flex-col max-w-6xl w-[1152px] items-start relative flex-[0_0_auto] bg-black rounded-[10px] overflow-hidden shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]">
<div className="flex flex-col max-w-6xl items-start relative w-full flex-[0_0_auto] bg-[url(/img/die-cut-stickers-by-vs-webp.png)] bg-cover bg-[50%_50%]">
<div className="flex flex-col items-center justify-end relative self-stretch w-full flex-[0_0_auto]">
<div className="flex items-start justify-end relative flex-1 self-stretch w-full grow">
<div className="flex flex-col min-w-12 items-start justify-end relative flex-1 self-stretch grow bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.01)_8%,rgba(0,0,0,0.05)_16%,rgba(0,0,0,0.11)_22%,rgba(0,0,0,0.18)_29%,rgba(0,0,0,0.26)_35%,rgba(0,0,0,0.35)_41%,rgba(0,0,0,0.45)_47%,rgba(0,0,0,0.55)_53%,rgba(0,0,0,0.65)_59%,rgba(0,0,0,0.74)_65%,rgba(0,0,0,0.82)_71%,rgba(0,0,0,0.89)_77%,rgba(0,0,0,0.95)_85%,rgba(0,0,0,0.99)_92%,rgba(0,0,0,1)_100%)]">
<div className="relative self-stretch min-w-12 w-full h-12">
{renderVideoControls()}

                      <div className="inline-flex flex-col items-start pl-1 pr-0 py-0 absolute top-0 left-[75px]">
<div className="relative w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-video font-[number:var(--www-vinylstatus-com-semantic-video-font-weight)] text-white text-[length:var(--www-vinylstatus-com-semantic-video-font-size)] tracking-[var(--www-vinylstatus-com-semantic-video-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-video-line-height)] whitespace-nowrap flex items-center justify-center [font-style:var(--www-vinylstatus-com-semantic-video-font-style)]">
/ 1:25
                        </div>
</div>
<div className="absolute left-[1008px] bottom-0 w-12 h-12">
<img
                          className="absolute top-0 right-12 w-px h-12"
                          alt="Input volume"
                          src="/img/input-volume.svg"
                        />
<div className="flex flex-col w-12 h-12 items-start absolute top-0 right-0">
<div className="flex flex-col w-12 h-12 items-center justify-center p-3.5 relative">
<img
                              className="relative w-5 h-5"
                              alt="Component"
                              src="/img/component-1-14.svg"
                            />
</div>
</div>
</div>
<div className="absolute left-[1056px] bottom-0 w-12 h-12 flex">
<div className="flex flex-1 w-12 relative flex-col h-12 items-start">
<div className="flex flex-col w-12 h-12 items-center justify-center p-3.5 relative">
<img
                              className="relative w-5 h-5"
                              alt="Component"
                              src="/img/component-1-15.svg"
                            />
</div>
</div>
</div>
<div className="absolute left-[1104px] bottom-0 w-12 h-12 flex">
<div className="flex flex-1 w-12 relative flex-col h-12 items-start">
<div className="flex flex-col w-12 h-12 items-center justify-center p-3.5 relative">
<img
                              className="relative w-5 h-5"
                              alt="Component"
                              src="/img/component-1-16.svg"
                            />
</div>
</div>
</div>
</div>
<img
                      className="relative self-stretch w-full h-6 object-cover"
                      alt="Input video time"
                      src="/img/input-video-time-scrubber.svg"
                    />
</div>
</div>
</div>
</div>
</div>
<div className="flex flex-wrap items-start justify-between gap-[0px_57.2px] px-7 py-0 relative self-stretch w-full flex-[0_0_auto]">
{commitmentFeatures.map((feature) => (
              <div key={feature.id} className="flex flex-col items-start relative flex-1 self-stretch grow">
<div className="flex items-center relative self-stretch w-full flex-[0_0_auto]">
<div className="max-w-[343.2px] w-[75px] h-[75px] bg-cover bg-[50%_50%] relative" style={{backgroundImage: `url(${feature.icon})`}} />
<div className="inline-flex flex-col items-start pl-3 pr-0 py-0 relative flex-[0_0_auto]">
<div className="inline-flex flex-col min-w-[256.2px] items-start gap-1.5 relative flex-[0_0_auto]">
<div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
<div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-lg tracking-[0] leading-7 whitespace-nowrap">
{feature.title.split('\n').map((line, i) => (
                            <React.Fragment key={i}>
{line}
                              {i < feature.title.split('\n').length - 1 && <br />}
                            </React.Fragment>
))}
                        </div>
</div>
<div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
<p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm tracking-[0] leading-5">
{feature.description.split('\n').map((line, i) => (
                            <React.Fragment key={i}>
{line}
                              {i < feature.description.split('\n').length - 1 && <br />}
                            </React.Fragment>
))}
                        </p>
</div>
</div>
</div>
</div>
</div>
))}
          </div>
</div>
</div>
{/* How It Works Section */}
      <div className="items-center gap-5 top-[5781px] flex flex-col w-full absolute left-0">
<div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
<div className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[42px] text-center tracking-[0] leading-[50px]">
How It Works?
          </div>
</div>
<div className="flex flex-col w-[856.5px] items-center relative flex-[0_0_auto]">
<p className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm text-center tracking-[0] leading-5">
Discover the magic of turning your imagination into reality with
            Vinyl Status. Our simple and intuitive
            <br />
process empowers you to create custom stickers that speak volumes.
          </p>
</div>
<div className="relative self-stretch w-full h-[712px]">
{howItWorksSteps.map((step, index) => (
            <div key={step.id} className={`flex flex-col w-[calc(100%_-_880px)] items-start p-6 absolute ${index < 2 ? 'top-0' : 'top-[370px]'} ${index % 2 === 0 ? 'left-0' : 'left-[880px]'}`}>
<img
                className={`absolute w-[120.00%] h-full top-[7.76%] ${index % 2 === 0 ? 'left-0' : 'left-[-21.92%]'}`}
                alt="Image"
                src={step.backgroundImage}
              />
<div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
<div className="relative max-w-[784.5px] w-[175px] h-[170px] bg-cover bg-[50%_50%]" style={{backgroundImage: `url(${step.icon})`}} />
<div className="pt-4 pb-0 px-0 inline-flex flex-col items-start relative flex-[0_0_auto]">
<div className="inline-flex items-center flex-col relative flex-[0_0_auto]">
<div className="w-fit [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-4xl leading-10 whitespace-nowrap relative flex items-center justify-center mt-[-1.00px] text-center tracking-[0]">
{step.title}
                    </div>
</div>
</div>
<div className="inline-flex flex-col max-w-md items-start pt-2 pb-0 px-0 relative flex-[0_0_auto]">
<div className="inline-flex flex-col max-w-md items-center px-[9.76px] py-0 relative flex-[0_0_auto]">
<p className="relative flex items-center justify-center w-fit mt-[-1.00px] ml-[-0.26px] mr-[-0.26px] [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-sm text-center tracking-[0] leading-5">
{step.description.split('\n').map((line, i) => (
                        <React.Fragment key={i}>
{line}
                          {i < step.description.split('\n').length - 1 && <br />}
                        </React.Fragment>
))}
                    </p>
</div>
</div>
</div>
</div>
))}
        </div>
</div>
{/* Reviews Rating Section */}
      <div className="items-center top-[6703px] flex flex-col w-full absolute left-0">
<div className="relative w-[856.5px] h-7">
<div className="inline-flex items-start justify-center absolute top-0 left-[215px]">
<p className="relative w-fit mt-[-1.00px] [font-family:'Hiragino_Sans-W
0',Helvetica] font-normal text-[#f97805] text-xl text-center tracking-[-3.00px] leading-7 whitespace-nowrap flex items-center justify-center">
★ ★ ★ ★ ★
            </p>
</div>
<p className="absolute top-[3px] left-[calc(50.00%_-_100px)] w-[314px] h-6 flex items-center justify-center [font-family:'Roboto',Helvetica] font-normal text-neutral-950 text-base text-center tracking-[0] leading-6 whitespace-nowrap">
Rated 4.9 out of 5 by over 5,000+ customers
          </p>
</div>
<div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
<div className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[42px] text-center tracking-[0] leading-[50px]">
Discover Thousand Of
            <br />
Rave Reviews
          </div>
</div>
<div className="flex w-[1681px] items-start justify-center gap-4 pt-8 pb-0 px-0 relative flex-[0_0_auto]">
{reviewVideos.map((video, index) => (
            <div key={video.id} className={`flex flex-col w-[266.83px] items-start relative self-stretch ${index === 0 ? 'ml-[-0.01px]' : index === reviewVideos.length - 1 ? 'mr-[-0.01px]' : ''}`}>
<div className={`max-w-[266.83px] flex flex-col items-start relative w-full flex-[0_0_auto] rounded-[10px] overflow-hidden shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a] bg-cover bg-[50%_50%]`} style={{backgroundImage: `url(${video.image})`}}>
<div className="flex flex-col items-center justify-end relative self-stretch w-full flex-[0_0_auto]">
<div className="flex items-start justify-end relative flex-1 self-stretch w-full grow">
<div className={`flex flex-col min-w-12 items-start justify-end relative flex-1 self-stretch grow ${index === 1 || index === 2 ? 'overflow-hidden' : ''} bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.01)_8%,rgba(0,0,0,0.05)_16%,rgba(0,0,0,0.11)_22%,rgba(0,0,0,0.18)_29%,rgba(0,0,0,0.26)_35%,rgba(0,0,0,0.35)_41%,rgba(0,0,0,0.45)_47%,rgba(0,0,0,0.55)_53%,rgba(0,0,0,0.65)_59%,rgba(0,0,0,0.74)_65%,rgba(0,0,0,0.82)_71%,rgba(0,0,0,0.89)_77%,rgba(0,0,0,0.95)_85%,rgba(0,0,0,0.99)_92%,rgba(0,0,0,1)_100%)]`}>
<div className={`relative self-stretch min-w-12 w-full h-12 ${index === 0 || index === 3 ? 'overflow-hidden' : ''}`}>
<div className="inline-flex flex-col items-end absolute left-12 bottom-0">
<div className="relative w-fit mt-[-1.00px] font-www-vinylstatus-com-semantic-video font-[number:var(--www-vinylstatus-com-semantic-video-font-weight)] text-white text-[length:var(--www-vinylstatus-com-semantic-video-font-size)] text-right tracking-[var(--www-vinylstatus-com-semantic-video-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-video-line-height)] whitespace-nowrap flex items-center justify-center [font-style:var(--www-vinylstatus-com-semantic-video-font-style)]">
0:00
                          </div>
</div>
<div className="absolute top-0 left-4 w-8 h-12 flex">
<div className="w-12 -ml-4 flex">
<div className="flex flex-1 w-12 relative flex-col h-12 items-start">
<div className="flex flex-col w-12 h-12 items-center justify-center p-3.5 relative">
<img
                                  className="relative w-5 h-5"
                                  alt="Component"
                                  src={`/img/component-1-${17 + index * 4}.svg`}
                                />
</div>
</div>
</div>
</div>
<div className="absolute left-[123px] bottom-0 w-12 h-12">
<img
                            className="absolute top-0 right-12 w-px h-12"
                            alt="Input volume"
                            src={`/img/${index === 0 ? 'image' : `input-volume${index > 1 ? `-${index}` : '-2'}`}.svg`}
                          />
<div className="flex flex-col w-12 h-12 items-start absolute top-0 right-0">
<div className="flex flex-col w-12 h-12 items-center justify-center p-3.5 relative">
<img
                                className="relative w-5 h-5"
                                alt="Component"
                                src={`/img/component-1-${18 + index * 4}.svg`}
                              />
</div>
</div>
</div>
<div className="absolute left-[171px] bottom-0 w-12 h-12 flex">
<div className="flex flex-1 w-12 relative flex-col h-12 items-start">
<div className="flex flex-col w-12 h-12 items-center justify-center p-3.5 relative">
<img
                                className="relative w-5 h-5"
                                alt="Component"
                                src={`/img/component-1-${19 + index * 4}.svg`}
                              />
</div>
</div>
</div>
<div className="absolute left-[219px] bottom-0 w-12 h-12 flex">
<div className="flex flex-1 w-12 relative flex-col h-12 items-start">
<div className="flex flex-col w-12 h-12 items-center justify-center p-3.5 relative">
<img
                                className="relative w-5 h-5"
                                alt="Component"
                                src={`/img/component-1-${20 + index * 4}.svg`}
                              />
</div>
</div>
</div>
</div>
{index >= 3 ? (
                        <div className="flex flex-col h-6 items-start pt-0 pb-5 px-4 relative self-stretch w-full">
<div className="flex items-start justify-center relative self-stretch w-full flex-[0_0_auto]">
<div className="relative flex-1 self-stretch grow bg-[#ffffff4c] rounded-sm shadow-[0px_2px_10px_#00000080]" />
</div>
</div>
) : (
                        <img
                          className="relative self-stretch w-full h-6 object-cover"
                          alt="Input video time"
                          src={`/img/input-video-time-scrubber${index > 0 ? `-${index}` : ''}.svg`}
                        />
)}
                    </div>
</div>
</div>
</div>
</div>
))}
        </div>
</div>
{/* Send Us Your Own Art Section */}
      <div className="flex flex-col w-full items-start px-0 py-16 absolute top-[7369px] left-0 bg-black">
<div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
<p className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-white text-[42px] text-center tracking-[0] leading-[50px]">
<span className="font-bold">
Send Us Your Own Art.
              <br />
The Choice Is{" "}
            </span>
<span className="font-[number:var(--www-vinylstatus-com-semantic-heading-2-font-weight)] [font-style:var(--www-vinylstatus-com-semantic-heading-2-font-style)] font-www-vinylstatus-com-semantic-heading-2 tracking-[var(--www-vinylstatus-com-semantic-heading-2-letter-spacing)] leading-[var(--www-vinylstatus-com-semantic-heading-2-line-height)] text-[length:var(--www-vinylstatus-com-semantic-heading-2-font-size)]">
Yours.
            </span>
</p>
</div>
</div>
{/* Follow Us on Instagram Section */}
      <div className="flex flex-col w-full items-center gap-5 absolute top-[7653px] left-0">
<div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
<div className="relative flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-neutral-950 text-[42px] text-center tracking-[0] leading-[50px]">
Follow us on instagram
          </div>
</div>
<div className="inline-flex items-center justify-center pt-[9.75px] pb-[10.25px] px-4 relative flex-[0_0_auto] bg-[#e06c2d] rounded-[32px] shadow-[0px_1px_2px_#0000000d]">
<div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-medium text-white text-sm text-center tracking-[1.10px] leading-5 whitespace-nowrap flex items-center justify-center">
@vinylstatus
          </div>
</div>
</div>
{/* Marquee Section */}
      <div className="items-start top-[7795px] flex flex-col w-full absolute left-0">
<div className="flex flex-col items-start px-0 py-4 relative self-stretch w-full flex-[0_0_auto] bg-[#5256f1] overflow-hidden">
<div className="flex w-[7328.01px] items-center relative flex-[0_0_auto] mr-[-5615.01px]">
{Array.from({ length: 18 }, (_, index) => {
              const itemIndex = index % marqueeItems.length;
              const item = marqueeItems[itemIndex];
              
              return (
                <div key={`${item.id}-${index}`} className="inline-flex flex-col min-h-14 items-start pl-10 pr-[10.98px] py-0 relative flex-[0_0_auto]">
<div className="inline-flex min-h-14 items-center relative flex-[0_0_auto]">
<div className="flex flex-col max-w-[287.69px] w-[41.02px] h-10 items-start pl-0 pr-3 py-0 relative">
<div className="max-w-[275.69px] w-[29.02px] h-10 bg-cover bg-[50%_50%] relative" style={{backgroundImage: `url(${item.icon})`}} />
</div>
<div className="inline-flex flex-col min-w-[263.69px] items-start relative flex-[0_0_auto]">
<div className="relative flex items-center justify-center w-fit mt-[-1.00px] font-www-vinylstatus-com-inter-bold font-[number:var(--www-vinylstatus-com-inter-bold-font-weight)] text-white text-[length:var(--www-vinylstatus-com-inter-bold-font-size)] tracking-[var(--www-vinylstatus-com-inter-bold-letter-spacing)] leading-[var(--www-vinylstatus-com-inter-bold-line-height)] whitespace-nowrap [font-style:var(--www-vinylstatus-com-inter-bold-font-style)]">
{item.text}
                      </div>
</div>
</div>
</div>
);
            })}
          </div>
</div>
<img
          className="relative self-stretch w-full flex-[0_0_auto] object-cover"
          alt="Container"
          src="/img/container-1.svg"
        />
</div>
</div>
);
};