import React from "react";
import Box from "@useweb/ui/Box";

import Logo from "./Logo/Logo";
import Navigation from "./Navigation/Navigation";

export default function Inner() {
  return (
    <Wrapper>
      <Logo />
      <Navigation />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Inner"
      sx={{
        display: "grid",
        width: "1440px",
        height: "50px",
        color: "rgba(255, 255, 255, 1)",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "298px",
        justifyContent: "space-between",
        alignItems: "start",
        paddingLeft: "120px",
        paddingRight: "120px",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
