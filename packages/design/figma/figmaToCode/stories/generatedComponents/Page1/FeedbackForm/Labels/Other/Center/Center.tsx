import React from "react";
import Box from "@useweb/ui/Box";

import Title from "./Title/Title";
import IconOther from "./IconOther/IconOther";

export default function Center() {
  return (
    <Wrapper>
      <Title />
      <Box sx={{ display: "grid", width: "35px", height: "7px" }}>
        <IconOther />
      </Box>
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Center"
      sx={{
        display: "grid",
        width: "35px",
        height: "50px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "27px",
      }}
    >
      {children}
    </Box>
  );
};
