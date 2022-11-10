import React from "react";
import Box from "@useweb/ui/Box";

import PublicHeaderDesktop from "./PublicHeaderDesktop/PublicHeaderDesktop";
import HeroContent from "./HeroContent/HeroContent";

export default function Hero() {
  return (
    <Wrapper>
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
        width: "1920px",
        height: "705.23px",
        color: "rgba(7, 14, 38, 1)",
        backgroundColor: "rgba(7, 14, 38, 1)",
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
