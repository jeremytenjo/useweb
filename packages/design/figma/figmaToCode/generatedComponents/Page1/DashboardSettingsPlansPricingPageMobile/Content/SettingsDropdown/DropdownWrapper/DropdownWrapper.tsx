import React from "react";
import Box from "@useweb/ui/Box";

import Dropdown from "./Dropdown/Dropdown";

export default function DropdownWrapper() {
  return (
    <Wrapper>
      <Dropdown />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="DropdownWrapper"
      sx={{
        display: "grid",
        width: "320px",
        height: "42.59px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "10px",
      }}
    >
      {children}
    </Box>
  );
};
