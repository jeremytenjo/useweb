import React from "react";
import Box from "@useweb/ui/Box";

import Logo from "./Logo/Logo";
import Left from "./Left/Left";

export default function Inner() {
  return (
    <Wrapper>
      <Logo viewBox="0 0 196px 47px" />
      <Left viewBox="0 0 706px 50px" />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Inner"
      sx={{
        display: "grid",
        width: "1440px",
        height: "50px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "298px",
        justifyContent: "space-between",
        alignItems: "start",
        paddingLeft: "120px",
        paddingRight: "120px",
      }}
    >
      {children}
    </Box>
  );
};
