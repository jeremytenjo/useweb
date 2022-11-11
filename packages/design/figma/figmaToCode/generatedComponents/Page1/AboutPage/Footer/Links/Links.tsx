import React from "react";
import Box from "@useweb/ui/Box";

import Item from "./Item/Item";
import Item14 from "./Item/Item";
import Item47 from "./Item/Item";

export default function Links() {
  return (
    <Wrapper>
      <Item />
      <Item14 />
      <Item47 />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Links"
      sx={{
        display: "grid",
        width: "529px",
        height: "262px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "7px",
      }}
    >
      {children}
    </Box>
  );
};
