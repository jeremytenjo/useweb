import React from "react";
import Box from "@useweb/ui/Box";

import Title from "./Title/Title";
import Description from "./Description/Description";
import StartCreatingButton from "./StartCreatingButton/StartCreatingButton";

export default function Info() {
  return (
    <Wrapper>
      <Title />
      <Description />
      <StartCreatingButton />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Info"
      sx={{
        display: "grid",
        width: "504px",
        height: "325px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "32px",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
