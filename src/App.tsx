import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { Screen3 } from "./screens/Screen3/Screen3";
import { Screen4 } from "./screens/Screen4/Screen4";
import { Screen6 } from "./screens/Screen6/Screen6";
import { Screen7 } from "./screens/Screen7/Screen7";
import { Stickerstore } from "./screens/Stickerstore/Stickerstore";
import { ThestickerverseCom } from "./screens/ThestickerverseCom/ThestickerverseCom";
import { ThestickerverseComScreen } from "./screens/ThestickerverseComScreen/ThestickerverseComScreen";
import { ThestickerverseComWrapper } from "./screens/ThestickerverseComWrapper/ThestickerverseComWrapper";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <ThestickerverseCom />,
  },
  {
    path: "/thestickerverseu46comu47home",
    element: <ThestickerverseCom />,
  },
  {
    path: "/thestickerverseu46comu47dashboard",
    element: <ThestickerverseComScreen />,
  },
  {
    path: "/thestickerverseu46comu47create",
    element: <ThestickerverseComWrapper />,
  },
  {
    path: "/thestickerverseu46comu47shop",
    element: <Screen3 />,
  },
  {
    path: "/thestickerverseu46comu47socialmediachoose",
    element: <Screen4 />,
  },
  {
    path: "/stickerstore",
    element: <Stickerstore />,
  },
  {
    path: "/thestickerverseu46comu47diecut",
    element: <Screen6 />,
  },
  {
    path: "/thestickerverseu46comu47socialmedia",
    element: <Screen7 />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
