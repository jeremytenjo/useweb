import React from "react";
import Box from "@useweb/ui/Box";

import Group2048 from "./Group2048/Group2048";
import Group2049 from "./Group2049/Group2049";
import Group2050 from "./Group2050/Group2050";

export default function Frame2061() {
  return (
    <Wrapper>
      <Group2048 />
      <Group2049 />
      <Group2050 />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Frame2061"
      sx={{
        display: "grid",
        width: "1199.7px",
        height: "447.76px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "80px",
      }}
    >
      {children}
    </Box>
  );
};
