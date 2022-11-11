import React from "react";
import Box from "@useweb/ui/Box";

import DropdownWrapper from "./DropdownWrapper/DropdownWrapper";

export default function SettingsDropdown() {
  return (
    <Wrapper>
      <DropdownWrapper />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="SettingsDropdown"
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
