import React from "react";
import Box from "@useweb/ui/Box";

import IconIdeaIcon from "./IconIdea/IconIdea";
import Title from "./Title/Title";

export default function Center() {
  return (
    <Wrapper>
      <IconIdeaIcon
        sx={{ width: "28px", height: "46.58px" }}
        viewBox="0 0 28 46.577392578125"
      />
      <Title />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Center"
      sx={{
        display: "grid",
        width: "29px",
        height: "70px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "8px",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
