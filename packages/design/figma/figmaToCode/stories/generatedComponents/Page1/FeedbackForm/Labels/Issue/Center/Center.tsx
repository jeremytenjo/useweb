import React from "react";
import Box from "@useweb/ui/Box";

import IconIssue from "./IconIssue/IconIssue";
import Title from "./Title/Title";

export default function Center() {
  return (
    <Wrapper>
      <IconIssue
        sx={{ width: "46.62px", height: "40.58px" }}
        viewBox="0 0 46.622802734375px 40.5751953125px"
      />
      <Title viewBox="0 0 33.903076171875px 16px" />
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
