import React from "react";
import Box from "@useweb/ui/Box";

import VectorIcon from "./Vector/Vector";
import VectorIcon55 from "./Vector/Vector";

export default function KeyboardArrowRight() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: "24.81px", height: "24.81px" }}
        viewBox="0 0 24.80615234375 24.8062744140625"
      />
      <VectorIcon55
        sx={{
          width: "7.66px",
          height: "12.4px",
          color: "rgba(155, 214, 9, 1)",
        }}
        viewBox="0 0 7.658935546875 12.403076171875"
      />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="KeyboardArrowRight"
      sx={{
        display: "grid",
        width: "24.81px",
        height: "24.81px",
        color: "rgba(255, 255, 255, 1)",
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};
