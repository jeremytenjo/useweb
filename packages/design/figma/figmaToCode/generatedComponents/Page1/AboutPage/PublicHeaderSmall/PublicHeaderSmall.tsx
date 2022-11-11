import React from "react";
import Box from "@useweb/ui/Box";

import PublicHeaderDesktopLoggedin from "./PublicHeaderDesktopLoggedin/PublicHeaderDesktopLoggedin";
import BrickBackground from "./BrickBackground/BrickBackground";

export default function PublicHeaderSmall() {
  return (
    <Wrapper>
      <PublicHeaderDesktopLoggedin />
      <BrickBackground />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="PublicHeaderSmall"
      sx={{
        display: "grid",
        position: "relative",
        width: "1918.67px",
        height: "81.58px",
        color: "rgba(14, 35, 148, 1)",
        backgroundColor: "rgba(14, 35, 148, 1)",
        gridAutoFlow: "row",
        justifyContent: "center",
      }}
    >
      {children}
    </Box>
  );
};
