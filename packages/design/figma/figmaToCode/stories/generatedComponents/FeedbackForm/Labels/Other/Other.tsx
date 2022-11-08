import React from "react";
import Box from "@useweb/ui/Box";

import IconOther from "./IconOther/IconOther";
import Other from "./Other/Other";

export default function Other() {
  return (
    <Wrapper>
      <IconOther />
      <Other />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Other"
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
