import React from "react";
import Box from "@useweb/ui/Box";

export default function Other() {
  return <Wrapper>Other</Wrapper>;
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Other"
      sx={{ display: "grid", width: "34.93px", height: "16px" }}
    >
      {children}
    </Box>
  );
};
