import React from "react";
import Box from "@useweb/ui/Box";

import BrickBackgroundIcon from "./BrickBackground/BrickBackground";

export default function BrickBackground() {
  return (
    <Wrapper>
      <BrickBackgroundIcon
        sx={{ width: "2158.67px", height: "537.66px" }}
        viewBox="0 0 2158.666748046875 537.6572265625"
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
        width: "2158.67px",
        height: "537.66px",
        color: "rgba(255, 255, 255, 1)",
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};
