import React from "react";
import Box from "@useweb/ui/Box";

import Group2050 from "./Group2050/Group2050";
import Group2049 from "./Group2049/Group2049";
import Group2048 from "./Group2048/Group2048";

export default function Group2061() {
  return (
    <Wrapper>
      <Group2050 />
      <Group2049 />
      <Group2048 />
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
