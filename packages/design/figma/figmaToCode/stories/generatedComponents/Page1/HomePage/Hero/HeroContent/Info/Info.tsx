import React from "react";
import Box from "@useweb/ui/Box";

import Title from "./Title/Title";
import Description from "./Description/Description";
import Cta from "./Cta/Cta";

export default function Info() {
  return (
    <Wrapper>
      <Title />
      <Description />
      <Cta />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Info"
      sx={{
        display: "grid",
        width: "503px",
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
