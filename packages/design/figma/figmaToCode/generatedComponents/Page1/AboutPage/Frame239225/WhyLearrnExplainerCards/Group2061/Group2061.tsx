import React from "react";
import Box from "@useweb/ui/Box";

import Group from "./Group/Group";
import Group from "./Group/Group";
import Group from "./Group/Group";

export default function Group2061() {
  return (
    <Wrapper>
      <Group />
      <Group />
      <Group />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Group2061"
      sx={{
        display: "grid",
        width: "1200px",
        height: "447.76px",
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};
