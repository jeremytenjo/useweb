import React from "react";
import Box from "@useweb/ui/Box";

import Title from "./Title/Title";
import IconIssue from "./IconIssue/IconIssue";

export default function Center() {
  return (
    <Wrapper>
      <Title />
      <Box sx={{ display: "grid", width: "46.62px", height: "40.58px" }}>
        <IconIssue />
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
        width: "46.62px",
        height: "68.58px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "12px",
        justifyContent: "center",
      }}
    >
      {children}
    </Box>
  );
};
