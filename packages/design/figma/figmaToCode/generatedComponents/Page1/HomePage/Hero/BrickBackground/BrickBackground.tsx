import React from "react";
import Box from "@useweb/ui/Box";

import BrickBackgroundIcon from "./BrickBackground/BrickBackground";

export default function BrickBackground() {
  return (
    <Wrapper>
      <BrickBackgroundIcon
        sx={{ width: "1920px", height: "702px" }}
        viewBox="0 0 1920 702"
      />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="BrickBackground"
      sx={{
        display: "grid",
        position: "absolute",
        left: "0px",
        top: "0px",
        background:
          "linear-gradient(100.21deg, rgba(0, 51, 98, 1) 0%, rgba(0, 47, 118, 1) 100% 86.51%)",
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};
