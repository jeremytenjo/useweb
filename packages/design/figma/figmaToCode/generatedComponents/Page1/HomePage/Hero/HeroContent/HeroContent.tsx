import React from "react";
import Box from "@useweb/ui/Box";

import Info from "./Info/Info";
import IntroVideo from "./IntroVideo/IntroVideo";

export default function HeroContent() {
  return (
    <Wrapper>
      <Info />
      <IntroVideo />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="HeroContent"
      sx={{
        display: "grid",
        width: "1200px",
        height: "455.23px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "105px",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </Box>
  );
};
