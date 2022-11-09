import React from "react";
import Box from "@useweb/ui/Box";

import BrickBackgroundIcon from "./BrickBackground/BrickBackground";

export default function BrickBackground() {
  return (
    <Wrapper>
      <BrickBackgroundIcon
        sx={{ width: "1920px", height: "702px" }}
        viewBox="0 0 1920px 702px"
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
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};
