import React from "react";
import Box from "@useweb/ui/Box";

import IconIssue from "./IconIssue/IconIssue";
import Issue from "./Issue/Issue";

export default function Issue() {
  return (
    <Wrapper>
      <IconIssue />
      <Issue />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Issue"
      sx={{
        display: "grid",
        width: "90.67px",
        height: "112px",
        borderRadius: "10px",
        backgroundColor: "rgba(247, 250, 252, 1)",
      }}
    >
      {children}
    </Box>
  );
};
