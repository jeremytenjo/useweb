import React from "react";
import Box from "@useweb/ui/Box";

import TabContent from "./TabContent/TabContent";

export default function Form() {
  return (
    <Wrapper>
      <TabContent />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Form"
      sx={{
        display: "grid",
        width: "320px",
        height: "1445.7px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "10px",
      }}
    >
      {children}
    </Box>
  );
};
