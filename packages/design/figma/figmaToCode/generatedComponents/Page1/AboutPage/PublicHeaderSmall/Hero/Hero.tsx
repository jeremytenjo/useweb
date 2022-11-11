import React from "react";
import Box from "@useweb/ui/Box";

import Group2062 from "./Group2062/Group2062";

export default function Hero() {
  return (
    <Wrapper>
      <Group2062 />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Hero"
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
