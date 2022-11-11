import React from "react";
import Box from "@useweb/ui/Box";

export default function Group2062() {
  return (
    <Wrapper>
      <Mask />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Group2062"
      sx={{
        display: "grid",
        width: "1920px",
        height: "81.58px",
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};

const Mask = () => {
  return (
    <Box
      data-id="Mask"
      sx={{
        width: "1920px",
        height: "81.58px",
        background:
          "linear-gradient(0deg, rgba(0, 51, 98, 1) 0%, rgba(0, 47, 118, 1) 100%)",
      }}
    >
      Mask
    </Box>
  );
};
