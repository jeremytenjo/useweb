import React from "react";
import Box from "@useweb/ui/Box";

import IconIdea from "./IconIdea/IconIdea";
import Title from "./Title/Title";

export default function Center() {
  return (
    <Wrapper>
      <IconIdea
        sx={{ width: "28px", height: "46.58px" }}
        viewBox="0 0 28px 46.577392578125px"
      />
      <Title viewBox="0 0 27.153076171875px 16px" />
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
