import React from "react";
import Box from "@useweb/ui/Box";

import Hero from "./Hero/Hero";
import BrickBackground from "./BrickBackground/BrickBackground";
import PublicHeaderDesktopLoggedin from "./PublicHeaderDesktopLoggedin/PublicHeaderDesktopLoggedin";

export default function PublicHeaderSmall() {
  return (
    <Wrapper>
      <Hero />
      <BrickBackground />
      <PublicHeaderDesktopLoggedin />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="PublicHeaderSmall"
      sx={{
        display: "grid",
        width: "1920px",
        height: "81.58px",
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};
