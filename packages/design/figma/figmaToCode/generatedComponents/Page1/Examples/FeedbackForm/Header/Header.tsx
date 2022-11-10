import React from "react";
import Box from "@useweb/ui/Box";

import Text from "@useweb/ui/Text";

export default function Header() {
  return (
    <Wrapper>
      <WhatSOnYourMind />
      <WhatSOnYourMindText />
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

const WhatSOnYourMind = () => {
  return (
    <Box
      data-id="WhatSOnYourMind"
      sx={{
        color: "rgba(26, 32, 44, 1)",
        fontWeight: 700,
        fontSize: 20,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeight: "20px",
      }}
    >
      WhatSOnYourMind
    </Box>
  );
};
function WhatSOnYourMindText() {
  return (
    <Text
      text={"What's on your mind?"}
      sx={{
        color: "rgba(26, 32, 44, 1)",
        fontWeight: 700,
        fontSize: 20,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeight: "20px",
      }}
    />
  );
}

const CloseButtonIcon = () => {
  return (
    <Box
      data-id="CloseButtonIcon"
      sx={{
        width: "11px",
        height: "11px",
        position: "absolute",
        left: "264px",
        top: "22px",
        color: "rgba(160, 174, 192, 1)",
      }}
    >
      CloseButtonIcon
    </Box>
  );
};
