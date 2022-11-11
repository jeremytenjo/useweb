import React from "react";
import Box from "@useweb/ui/Box";

import Frame from "./Frame/Frame";

export default function TestCont() {
  return (
    <Wrapper>
      <Frame />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="TestCont"
      sx={{
        display: "grid",
        width: "1169px",
        height: "288px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
      }}
    >
      {children}
    </Box>
  );
};
