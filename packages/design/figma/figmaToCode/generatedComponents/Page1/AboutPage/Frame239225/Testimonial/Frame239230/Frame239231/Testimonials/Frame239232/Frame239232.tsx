import React from "react";
import Box from "@useweb/ui/Box";

import TestCont from "./TestCont/TestCont";

export default function Frame239232() {
  return (
    <Wrapper>
      <TestCont />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Frame239232"
      sx={{
        display: "grid",
        width: "1189px",
        height: "308px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "10px",
        paddingLeft: "10px",
        paddingRight: "10px",
        paddingTop: "10px",
        paddingBottom: "10px",
      }}
    >
      {children}
    </Box>
  );
};
