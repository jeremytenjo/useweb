import React from "react";
import Box from "@useweb/ui/Box";

import Title from "./Title/Title";
import IconIdea from "./IconIdea/IconIdea";

export default function Center() {
  return (
    <Wrapper>
      <Title />
      <IconIdea sx={{}} />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Center"
      sx={{
        display: "grid",
        width: "28px",
        height: "70.58px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "8px",
      }}
    >
      {children}
    </Box>
  );
};
