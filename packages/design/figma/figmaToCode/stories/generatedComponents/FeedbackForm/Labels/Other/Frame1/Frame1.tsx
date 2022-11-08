import React from "react";
import Box from "@useweb/ui/Box";

import Center from "./Center/Center";

export default function Frame1() {
  return (
    <Wrapper>
      <Center />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Frame1"
      sx={{
        display: "grid",
        width: "55px",
        height: "70px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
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
