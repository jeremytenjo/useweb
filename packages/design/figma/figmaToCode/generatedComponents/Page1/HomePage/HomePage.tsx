import React from "react";
import Box from "@useweb/ui/Box";

import Hero from "./Hero/Hero";

export default function HomePage() {
  return (
    <Wrapper>
      <Hero />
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
        color: "rgba(248, 249, 250, 1)",
        backgroundColor: "rgba(248, 249, 250, 1)",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
