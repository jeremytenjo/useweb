import React from "react";
import Box from "@useweb/ui/Box";

import Inner from "./Inner/Inner";

export default function List() {
  return (
    <Wrapper>
      <Inner />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="List"
      sx={{
        display: "grid",
        width: "1440px",
        height: "90px",
        color: "rgba(0, 17, 77, 1)",
        backgroundColor: "rgba(0, 17, 77, 1)",
        gridAutoFlow: "row",
        gridGap: "-178px",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: "20px",
        paddingBottom: "20px",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
