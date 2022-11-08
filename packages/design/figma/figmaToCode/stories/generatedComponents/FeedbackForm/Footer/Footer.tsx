import React from "react";
import Box from "@useweb/ui/Box";

export default function Footer() {
  return (
    <Wrapper>
      <div>children go here</div>
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Footer"
      sx={{
        display: "grid",
        width: "243.09px",
        height: "31px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "4px",
        justifyContent: "center",
        aligItems: "center",
        paddingLeft: "51px",
        paddingRight: "51px",
        paddingTop: "7px",
        paddingBottom: "7px",
      }}
    >
      {children}
    </Box>
  );
};
