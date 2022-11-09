import React from "react";
import Box from "@useweb/ui/Box";

import Videoplacholder from "./Videoplacholder/Videoplacholder";
import PlayButton from "./PlayButton/PlayButton";

export default function IntroVideo() {
  return (
    <Wrapper>
      <Videoplacholder />
      <PlayButton />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="IntroVideo"
      sx={{ display: "grid", backgroundColor: "rgba(0, 0, 0, 0)" }}
    >
      {children}
    </Box>
  );
};
