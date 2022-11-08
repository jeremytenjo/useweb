import React from "react";
import Box from "@useweb/ui/Box";

export default function Header() {
  return (
    <Wrapper>
      <div>children go here</div>
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Header"
      sx={{
        display: "grid",
        width: "288px",
        height: "56px",
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};
