import React from "react";
import Box from "@useweb/ui/Box";

import Center from "./Center/Center";

export default function Idea() {
  return (
    <Wrapper>
      <Center />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Idea"
      sx={{
        display: "grid",
        width: "90px",
        height: "110px",
        color: "rgba(247, 250, 252, 1)",
        borderRadius: "10px",
        backgroundColor: "rgba(247, 250, 252, 1)",
        gridAutoFlow: "column",
        gridGap: "10px",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: "31px",
        paddingRight: "31px",
        paddingTop: "20px",
        paddingBottom: "20px",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
