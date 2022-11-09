import React from "react";
import Box from "@useweb/ui/Box";

import Center from "./Center/Center";

export default function Issue() {
  return (
    <Wrapper>
      <Center viewBox="0 0 46.622802734375px 68.5751953125px" />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Issue"
      sx={{
        display: "grid",
        width: "90.62px",
        height: "111px",
        borderRadius: "10px",
        backgroundColor: "rgba(247, 250, 252, 1)",
        gridAutoFlow: "column",
        gridGap: "10px",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: "22px",
        paddingRight: "22px",
        paddingTop: "20px",
        paddingBottom: "20px",
      }}
    >
      {children}
    </Box>
  );
};
