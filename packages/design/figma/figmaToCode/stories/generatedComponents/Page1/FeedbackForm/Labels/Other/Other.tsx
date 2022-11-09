import React from "react";
import Box from "@useweb/ui/Box";

import Center from "./Center/Center";

export default function Other() {
  return (
    <Wrapper>
      <Center viewBox="0 0 35px 50px" />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Other"
      sx={{
        display: "grid",
        width: "89px",
        height: "111px",
        borderRadius: "10px",
        backgroundColor: "rgba(247, 250, 252, 1)",
        gridAutoFlow: "column",
        gridGap: "10px",
        justifyContent: "center",
        aligItems: "center",
        paddingLeft: "27px",
        paddingRight: "27px",
        paddingTop: "20px",
        paddingBottom: "20px",
      }}
    >
      {children}
    </Box>
  );
};
