import React from "react";
import Box from "@useweb/ui/Box";

import Label from "./Label/Label";

export default function Button() {
  return (
    <Wrapper>
      <Label />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Button"
      sx={{
        display: "grid",
        width: "141px",
        height: "45px",
        color: "rgba(154, 252, 205, 1)",
        borderRadius: "20px",
        backgroundColor: "rgba(154, 252, 205, 1)",
        gridAutoFlow: "column",
        gridGap: "10px",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: "20px",
        paddingRight: "20px",
        paddingTop: "13px",
        paddingBottom: "13px",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
