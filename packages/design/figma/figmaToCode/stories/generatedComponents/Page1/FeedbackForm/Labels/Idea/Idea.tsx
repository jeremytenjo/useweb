import React from "react";
import Box from "@useweb/ui/Box";

import Center from "./Center/Center";

export default function Idea() {
  return (
    <Wrapper>
      <Center viewBox="0 0 28px 70.577392578125px" />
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
        height: "110.58px",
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
