import React from "react";
import Box from "@useweb/ui/Box";

import WhatSOnYourMind from "./WhatSOnYourMind/WhatSOnYourMind";
import CloseButtonIcon from "./CloseButton/CloseButton";

export default function Header() {
  return (
    <Wrapper>
      <WhatSOnYourMind />
      <CloseButtonIcon
        sx={{
          width: "11px",
          height: "11px",
          position: "absolute",
          left: "264px",
          top: "22px",
          color: "rgba(160, 174, 192, 1)",
        }}
        viewBox="0 0 11 11"
      />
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
        width: "286.62px",
        height: "56px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "26px",
        justifyContent: "center",
        alignItems: "center",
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

const hll = () => "hollla";
