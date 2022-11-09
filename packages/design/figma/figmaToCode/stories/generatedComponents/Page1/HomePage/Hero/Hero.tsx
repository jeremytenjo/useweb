import React from "react";
import Box from "@useweb/ui/Box";

import BrickBackground from "./BrickBackground/BrickBackground";
import PublicHeaderDesktop from "./PublicHeaderDesktop/PublicHeaderDesktop";
import HeroContent from "./HeroContent/HeroContent";

export default function Hero() {
  return (
    <Wrapper>
      <BrickBackground viewBox="0 0 1920px 702px" />
      <PublicHeaderDesktop viewBox="0 0 1440px 87px" />
      <HeroContent viewBox="0 0 1200px 455.234619140625px" />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Hero"
      sx={{
        display: "grid",
        position: "relative",
        width: "1920px",
        height: "702.23px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "80px",
        justifyContent: "center",
        paddingBottom: "80px",
      }}
    >
      {children}
    </Box>
  );
};
