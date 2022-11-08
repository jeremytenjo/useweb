import React from "react";
import Box from "@useweb/ui/Box";

export default function Labels() {
  return (
    <Wrapper>
      <div>children go here</div>
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Labels"
      sx={{
        display: "grid",
        width: "288.02px",
        height: "112px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "8px",
      }}
    >
      {children}
    </Box>
  );
};
