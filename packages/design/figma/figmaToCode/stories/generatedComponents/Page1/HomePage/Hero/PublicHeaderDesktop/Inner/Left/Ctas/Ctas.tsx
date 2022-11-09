import React from "react";
import Box from "@useweb/ui/Box";

import Docs from "./Docs/Docs";
import Button from "./Button/Button";

export default function Ctas() {
  return (
    <Wrapper>
      <Docs viewBox="0 0 43px 24px" />
      <Button viewBox="0 0 154px 50px" />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Ctas"
      sx={{
        display: "grid",
        width: "217px",
        height: "50px",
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
