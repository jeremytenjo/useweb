import React from "react";
import Box from "@useweb/ui/Box";

import Navigation from "./Navigation/Navigation";
import Ctas from "./Ctas/Ctas";

export default function Left() {
  return (
    <Wrapper>
      <Navigation viewBox="0 0 423px 24px" />
      <Ctas viewBox="0 0 217px 50px" />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Left"
      sx={{
        display: "grid",
        width: "706px",
        height: "50px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "66px",
        justifyContent: "center",
      }}
    >
      {children}
    </Box>
  );
};
