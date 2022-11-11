import React from "react";
import Box from "@useweb/ui/Box";

import HomePage from "./HomePage/HomePage";
import Examples from "./Examples/Examples";
import AboutPage from "./AboutPage/AboutPage";

export default function Page() {
  return (
    <Wrapper>
      <HomePage />
      <Examples />
      <AboutPage />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box data-id="Page" sx={{ backgroundColor: "rgba(245, 245, 245, 1)" }}>
      {children}
    </Box>
  );
};
