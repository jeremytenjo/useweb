import React from "react";
import Box from "@useweb/ui/Box";

import WhatSOnYourMind from "./WhatSOnYourMind/WhatSOnYourMind";
import CloseButton from "./CloseButton/CloseButton";

export default function Header() {
  return (
    <Wrapper>
      <WhatSOnYourMind />
      <CloseButton />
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
