import React from "react";
import Box from "@useweb/ui/Box";

import Docs from "./Docs/Docs";
import Button from "./Button/Button";

export default function Ctas() {
  return (
    <Wrapper>
      <Docs />
      <Button />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Ctas"
      sx={{
        display: "grid",
        width: "201px",
        height: "45px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "20px",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
