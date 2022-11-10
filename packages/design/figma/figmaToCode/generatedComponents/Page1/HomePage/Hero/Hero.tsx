import React from "react";
import Box from "@useweb/ui/Box";

import PublicHeaderDesktop from "./PublicHeaderDesktop/PublicHeaderDesktop";

export default function Hero() {
  return (
    <Wrapper>
      <PublicHeaderDesktop />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Hero"
      sx={{
        display: "grid",
        width: "1920px",
        height: "170px",
        color: "rgba(7, 14, 38, 1)",
        backgroundColor: "rgba(7, 14, 38, 1)",
        gridAutoFlow: "row",
        gridGap: "80px",
        justifyContent: "center",
        paddingBottom: "80px",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
