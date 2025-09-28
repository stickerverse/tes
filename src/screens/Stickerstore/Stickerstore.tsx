import React from "react";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { MainContentSection } from "./sections/MainContentSection/MainContentSection";
import { ModalOverlaySection } from "./sections/ModalOverlaySection/ModalOverlaySection";
import { NavigationBarSection } from "./sections/NavigationBarSection/NavigationBarSection";
import { StickerGridSection } from "./sections/StickerGridSection/StickerGridSection";

export const Stickerstore = (): JSX.Element => {
  return (
    <main
      className="flex flex-col items-center justify-center relative bg-white"
      data-model-id="2074:7834"
    >
      <MainContentSection />
      <NavigationBarSection />
      <StickerGridSection />
      <ModalOverlaySection />
      <FooterSection />
    </main>
  );
};
