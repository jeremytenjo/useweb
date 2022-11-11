import React from "react";
import Box from "@useweb/ui/Box";

import Plan from "./Plan/Plan";
import Plan21 from "./Plan/Plan";
import Plan61 from "./Plan/Plan";

export default function PriceTable() {
  return (
    <Wrapper>
      <Plan />
      <Plan21 />
      <Plan61 />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="PriceTable"
      sx={{
        display: "grid",
        width: "304.9px",
        height: "1326.92px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "25px",
        justifyContent: "center",
      }}
    >
      {children}
    </Box>
  );
};
