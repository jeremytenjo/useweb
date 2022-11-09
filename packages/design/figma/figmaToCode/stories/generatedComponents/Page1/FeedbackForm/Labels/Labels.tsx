import React from "react";
import Box from "@useweb/ui/Box";

import Issue from "./Issue/Issue";
import Idea from "./Idea/Idea";
import Other from "./Other/Other";

export default function Labels() {
  return (
    <Wrapper>
      <Issue viewBox="0 0 90.622802734375px 111px" />
      <Idea viewBox="0 0 90px 110.577392578125px" />
      <Other viewBox="0 0 89px 111px" />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Labels"
      sx={{
        display: "grid",
        width: "285.62px",
        height: "111px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "8px",
      }}
    >
      {children}
    </Box>
  );
};
