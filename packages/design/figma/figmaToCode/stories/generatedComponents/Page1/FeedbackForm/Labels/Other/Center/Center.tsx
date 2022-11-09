import React from "react";
import Box from "@useweb/ui/Box";

import IconOther from "./IconOther/IconOther";
import Title from "./Title/Title";

export default function Center() {
  return (
    <Wrapper>
      <IconOther sx={{ width: "35px", height: "7px" }} viewBox="0 0 35px 7px" />
      <Title viewBox="0 0 34.9312744140625px 16px" />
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
        justifyContent: "space-between",
        alignItems: "start",
      }}
    >
      {children}
    </Box>
  );
};
