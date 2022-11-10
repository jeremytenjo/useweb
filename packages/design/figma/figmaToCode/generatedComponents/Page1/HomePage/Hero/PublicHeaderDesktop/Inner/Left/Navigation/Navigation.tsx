import React from "react";
import Box from "@useweb/ui/Box";

import Home from "./Home/Home";
import Pages from "./Pages/Pages";
import Stude from "./Stude/Stude";
import Landings from "./Landings/Landings";
import Docs from "./Docs/Docs";

export default function Navigation() {
  return (
    <Wrapper>
      <Home />
      <Pages />
      <Stude />
      <Landings />
      <Docs />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Navigation"
      sx={{
        display: "grid",
        width: "387px",
        height: "19px",
        color: "rgba(255, 255, 255, 1)",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "20px",
        justifyContent: "center",
        alignItems: "end",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
