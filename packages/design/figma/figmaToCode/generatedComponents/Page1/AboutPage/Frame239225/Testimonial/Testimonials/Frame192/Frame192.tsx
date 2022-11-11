import React from "react";
import Box from "@useweb/ui/Box";

import Frame from "./Frame/Frame";
import Frame from "./Frame/Frame";

export default function Frame192() {
  return (
    <Wrapper>
      <Frame />
      <Frame />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Frame192"
      sx={{
        display: "grid",
        width: "1325.07px",
        height: "96.27px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "466.1507873535156px",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </Box>
  );
};
