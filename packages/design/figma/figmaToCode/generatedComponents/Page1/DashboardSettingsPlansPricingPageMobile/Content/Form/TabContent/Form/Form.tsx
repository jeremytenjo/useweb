import React from "react";
import Box from "@useweb/ui/Box";

import Form51 from "./Form/Form";

export default function Form() {
  return (
    <Wrapper>
      <Form51 />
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
        height: "1373.46px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "17.238162994384766px",
      }}
    >
      {children}
    </Box>
  );
};
