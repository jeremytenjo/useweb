import React from "react";
import Box from "@useweb/ui/Box";

import Videoplacholder from "./Videoplacholder/Videoplacholder";
import VectorIcon from "./Vector/Vector";

export default function IntroVideo() {
  return (
    <Wrapper>
      <Videoplacholder />
      <VectorIcon
        sx={{
          width: "68px",
          height: "68px",
          position: "absolute",
          left: "262px",
          top: "188px",
        }}
        viewBox="0 0 68 68"
      />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="IntroVideo"
      sx={{
        display: "grid",
        position: "relative",
        width: "592px",
        height: "444.5px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
