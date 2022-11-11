import React from "react";
import Box from "@useweb/ui/Box";

import Frame42913 from "./Frame42913/Frame42913";
import Frame42920 from "./Frame42920/Frame42920";
import Frame42914 from "./Frame42914/Frame42914";

export default function Plan() {
  return (
    <Wrapper>
      <Frame42913 />
      <Frame42920 />
      <Line253 />
      <Frame42914 />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Plan"
      sx={{
        display: "grid",
        width: "304px",
        height: "383px",
        background:
          "linear-gradient(0deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100%)",
        borderRadius: "10.394365310668945px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "20.78873062133789px",
        paddingLeft: "34.647884368896484px",
        paddingRight: "34.647884368896484px",
        paddingTop: "34.647884368896484px",
        paddingBottom: "34.647884368896484px",
      }}
    >
      {children}
    </Box>
  );
};

const Line253 = () => {
  return (
    <Box data-id="Line253" sx={{}}>
      Line253
    </Box>
  );
};
