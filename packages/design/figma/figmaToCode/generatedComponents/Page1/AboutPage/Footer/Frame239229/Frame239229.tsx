import React from "react";
import Box from "@useweb/ui/Box";

import Frame from "./Frame/Frame";
import Frame from "./Frame/Frame";
import SocialLinks from "./SocialLinks/SocialLinks";

export default function Frame239229() {
  return (
    <Wrapper>
      <Frame />
      <Frame />
      <SocialLinks />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Frame239229"
      sx={{
        display: "grid",
        width: "224px",
        height: "244.86px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "37px",
      }}
    >
      {children}
    </Box>
  );
};
