import React from "react";
import Box from "@useweb/ui/Box";

import Frame239230 from "./Frame239230/Frame239230";

export default function Testimonial() {
  return (
    <Wrapper>
      <Rectangle730 />
      <Frame239230 />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Testimonial"
      sx={{
        display: "grid",
        width: "1440px",
        height: "906px",
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};

const Rectangle730 = () => {
  return (
    <Box data-id="Rectangle730" sx={{ width: "1440px", height: "906px" }}>
      Rectangle730
    </Box>
  );
};
