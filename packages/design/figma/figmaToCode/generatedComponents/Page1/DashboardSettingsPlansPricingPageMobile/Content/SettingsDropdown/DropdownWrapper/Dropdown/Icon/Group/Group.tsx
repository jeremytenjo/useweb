import React from "react";
import Box from "@useweb/ui/Box";

import VectorIcon from "./Vector/Vector";

export default function Group() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: "10.06px", height: "5.03px" }}
        viewBox="0 0 10.055610656738281 5.02783203125"
      />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Group"
      sx={{
        display: "grid",
        width: "10.06px",
        height: "5.03px",
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};
