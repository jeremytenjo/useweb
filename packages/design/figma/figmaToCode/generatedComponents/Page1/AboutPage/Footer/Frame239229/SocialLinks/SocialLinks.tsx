import React from "react";
import Box from "@useweb/ui/Box";

import VectorIcon from "./Vector/Vector";
import VectorIcon49 from "./Vector/Vector";
import VectorIcon33 from "./Vector/Vector";
import VectorIcon39 from "./Vector/Vector";

export default function SocialLinks() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: "27px", height: "27px", color: "rgba(255, 255, 255, 1)" }}
        viewBox="0 0 27 27"
      />
      <VectorIcon49
        sx={{ width: "27px", height: "27px", color: "rgba(255, 255, 255, 1)" }}
        viewBox="0 0 27 27"
      />
      <VectorIcon33
        sx={{ width: "27px", height: "27px", color: "rgba(255, 255, 255, 1)" }}
        viewBox="0 0 27 27"
      />
      <VectorIcon39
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
