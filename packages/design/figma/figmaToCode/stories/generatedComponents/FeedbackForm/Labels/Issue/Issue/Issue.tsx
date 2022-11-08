import React from "react";
import Box from "@useweb/ui/Box";

export default function Issue() {
  return <Wrapper>Issue</Wrapper>;
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Issue"
      sx={{ display: "grid", width: "33.9px", height: "16px" }}
    >
      {children}
    </Box>
  );
};
