import React from "react";
import Box from "@useweb/ui/Box";

import Hero from "./Hero/Hero";

export default function HomePage() {
  return (
    <Wrapper>
      <Hero viewBox="0 0 1920px 702.234619140625px" />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="HomePage"
      sx={{
        display: "grid",
        width: "1920px",
        height: "6864px",
        backgroundColor: "rgba(248, 249, 250, 1)",
      }}
    >
      {children}
    </Box>
  );
};
