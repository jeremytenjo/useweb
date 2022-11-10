import React from "react";
import Box from "@useweb/ui/Box";

import IconOtherIcon from "./IconOther/IconOther";
import Title from "./Title/Title";

export default function Center() {
  return (
    <Wrapper>
      <IconOtherIcon
        sx={{ width: "35px", height: "7px", color: "rgba(45, 55, 72, 1)" }}
        viewBox="0 0 35 7"
      />
      <Title />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Center"
      sx={{
        display: "grid",
        width: "36px",
        height: "70px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "27px",
        justifyContent: "space-between",
        alignItems: "start",
        paddingTop: "20px",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
