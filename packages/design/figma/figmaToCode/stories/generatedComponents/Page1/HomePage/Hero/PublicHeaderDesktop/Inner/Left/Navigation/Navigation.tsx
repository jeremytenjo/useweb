import React from "react";
import Box from "@useweb/ui/Box";

import Home from "./Home/Home";
import Pages from "./Pages/Pages";
import Home from "./Home/Home";
import Landings from "./Landings/Landings";
import Docs from "./Docs/Docs";

export default function Navigation() {
  return (
    <Wrapper>
      <Home viewBox="0 0 48px 24px" />
      <Pages viewBox="0 0 49px 24px" />
      <Home viewBox="0 0 126px 24px" />
      <Landings viewBox="0 0 55px 24px" />
      <Docs viewBox="0 0 65px 24px" />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Navigation"
      sx={{
        display: "grid",
        width: "423px",
        height: "24px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "20px",
        justifyContent: "center",
        alignItems: "end",
      }}
    >
      {children}
    </Box>
  );
};
