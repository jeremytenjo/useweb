import React from "react";
import Box from "@useweb/ui/Box";

import ReactangleLinerarGradient from "./ReactangleLinerarGradient/ReactangleLinerarGradient";
import ReactangleImage from "./ReactangleImage/ReactangleImage";

export default function Rectanges() {
  return (
    <Wrapper>
      <ReactangleLinerarGradient />
      <ReactangleImage />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Rectanges"
      sx={{
        display: "grid",
        width: "656px",
        height: "143px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "20px",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
