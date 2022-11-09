import React from "react";
import Box from "@useweb/ui/Box";

import WhatSOnYourMind from "./WhatSOnYourMind/WhatSOnYourMind";
import CloseButton from "./CloseButton/CloseButton";

export default function Header() {
  return (
    <Wrapper>
      <WhatSOnYourMind />
      <Box
        sx={{
          display: "grid",
          width: "11px",
          height: "11px",
          position: "absolute",
        }}
      >
        <CloseButton />
      </Box>
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Header"
      sx={{
        display: "grid",
        position: "relative",
        width: "285.62px",
        height: "56px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "26px",
        justifyContent: "center",
        aligItems: "center",
        paddingLeft: "7px",
        paddingRight: "7px",
        paddingTop: "16px",
        paddingBottom: "16px",
      }}
    >
      {children}
    </Box>
  );
};
