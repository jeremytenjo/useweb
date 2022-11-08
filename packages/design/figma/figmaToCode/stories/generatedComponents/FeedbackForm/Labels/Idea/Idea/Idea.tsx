import React from "react";
import Box from "@useweb/ui/Box";

export default function Idea() {
  return <Wrapper>Idea</Wrapper>;
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Idea"
      sx={{ display: "grid", width: "27.15px", height: "16px" }}
    >
      {children}
    </Box>
  );
};
