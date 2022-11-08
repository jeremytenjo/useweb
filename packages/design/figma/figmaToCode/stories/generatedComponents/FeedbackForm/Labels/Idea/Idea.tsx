import React from "react";
import Box from "@useweb/ui/Box";

import IconIdea from "./IconIdea/IconIdea";
import Title from "./Title/Title";

export default function Idea() {
  return (
    <Wrapper>
      <IconIdea />
      <Title />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Idea"
      sx={{
        display: "grid",
        width: "90.67px",
        height: "112px",
        borderRadius: "10px",
        backgroundColor: "rgba(247, 250, 252, 1)",
      }}
    >
      {children}
    </Box>
  );
};
