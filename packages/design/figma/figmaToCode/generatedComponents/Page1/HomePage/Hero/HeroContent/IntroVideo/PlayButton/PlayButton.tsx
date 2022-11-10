import React from "react";
import Box from "@useweb/ui/Box";

import VectorIcon from "./Vector/Vector";

export default function PlayButton() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: "68px",
          height: "68px",
          background:
            "linear-gradient(100.21deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100% 86.51%)",
        }}
        viewBox="0 0 68 68"
      />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="PlayButton"
      sx={{
        display: "grid",
        color: "rgba(255, 255, 255, 1)",
        borderRadius: "94px",
        backgroundColor: "rgba(255, 255, 255, 1)",
        gridAutoFlow: "row",
        gridGap: "10px",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: "5px",
        paddingRight: "5px",
        paddingTop: "5px",
        paddingBottom: "5px",
      }}
    >
      {children}
    </Box>
  );
};
