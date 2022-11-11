import React from "react";
import Box from "@useweb/ui/Box";

import Plan from "./Plan/Plan";
import Plan69 from "./Plan/Plan";
import Plan43 from "./Plan/Plan";

export default function PriceTable() {
  return (
    <Wrapper>
      <Plan />
      <Plan69 />
      <Plan43 />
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
