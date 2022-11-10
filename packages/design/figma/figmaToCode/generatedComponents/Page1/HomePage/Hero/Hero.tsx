import React from "react";
import Box from "@useweb/ui/Box";

import BrickBackground from "./BrickBackground/BrickBackground";
import PublicHeaderDesktop from "./PublicHeaderDesktop/PublicHeaderDesktop";
import HeroContent from "./HeroContent/HeroContent";

export default function Hero() {
  return (
    <Wrapper>
      <BrickBackground />
      <PublicHeaderDesktop />
      <HeroContent />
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
        height: "705.23px",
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
