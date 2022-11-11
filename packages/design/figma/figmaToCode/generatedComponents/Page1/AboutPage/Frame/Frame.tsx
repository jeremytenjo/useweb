import React from "react";
import Box from "@useweb/ui/Box";

import AboutHero from "./AboutHero/AboutHero";
import WhyLearrnExplainerCards from "./WhyLearrnExplainerCards/WhyLearrnExplainerCards";
import Testimonial from "./Testimonial/Testimonial";

export default function Frame() {
  return (
    <Wrapper>
      <AboutHero />
      <WhyLearrnExplainerCards />
      <Testimonial />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Frame"
      sx={{
        display: "grid",
        width: "1440px",
        height: "2453px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "116px",
        justifyContent: "center",
      }}
    >
      {children}
    </Box>
  );
};
