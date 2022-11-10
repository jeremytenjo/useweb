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
        width: "1440px",
        height: "444.5px",
        color: "rgba(0, 17, 77, 1)",
        borderRadius: "17px",
        backgroundColor: "rgba(0, 17, 77, 1)",
        gridAutoFlow: "column",
        gridGap: "105px",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: "117px",
        paddingRight: "117px",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
