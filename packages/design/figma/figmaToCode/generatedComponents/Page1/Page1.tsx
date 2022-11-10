import React from "react";
import Box from "@useweb/ui/Box";

import HomePage from "./HomePage/HomePage";
import Examples from "./Examples/Examples";

export default function Page1() {
  return (
    <Wrapper>
      <HomePage />
      <Examples />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box data-id="Page1" sx={{ backgroundColor: "rgba(245, 245, 245, 1)" }}>
      {children}
    </Box>
  );
};
