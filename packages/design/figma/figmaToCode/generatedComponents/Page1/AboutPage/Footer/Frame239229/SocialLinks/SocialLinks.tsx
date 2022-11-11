import React from "react";
import Box from "@useweb/ui/Box";

import VectorIcon from "./Vector/Vector";
import VectorIcon86 from "./Vector/Vector";
import VectorIcon35 from "./Vector/Vector";
import VectorIcon8 from "./Vector/Vector";

export default function SocialLinks() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: "27px", height: "27px", color: "rgba(255, 255, 255, 1)" }}
        viewBox="0 0 27 27"
      />
      <VectorIcon86
        sx={{ width: "27px", height: "27px", color: "rgba(255, 255, 255, 1)" }}
        viewBox="0 0 27 27"
      />
      <VectorIcon35
        sx={{ width: "27px", height: "27px", color: "rgba(255, 255, 255, 1)" }}
        viewBox="0 0 27 27"
      />
      <VectorIcon8
        sx={{
          width: "27px",
          height: "30.86px",
          color: "rgba(255, 255, 255, 1)",
        }}
        viewBox="0 0 27 30.85711669921875"
      />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="SocialLinks"
      sx={{
        display: "grid",
        width: "141px",
        height: "30.86px",
        color: "rgba(255, 255, 255, 1)",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "11px",
      }}
    >
      {children}
    </Box>
  );
};
