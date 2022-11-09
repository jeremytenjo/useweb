import React from "react";
import Box from "@useweb/ui/Box";

import Info from "./Info/Info";
import IntroVideo from "./IntroVideo/IntroVideo";

export default function HeroContent() {
  return (
    <Wrapper>
      <Info viewBox="0 0 503px 325px" />
      <IntroVideo viewBox="0 0 592px 444.502197265625px" />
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
      }}
    >
      {children}
    </Box>
  );
};
