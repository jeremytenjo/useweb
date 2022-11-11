import React from "react";
import MuiButton from "@useweb/ui/Button";

import Frame42 from "./Frame42/Frame42";

export default function MenuButton() {
  return (
    <Wrapper>
      <Frame42 />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id="MenuButton"
      sx={{
        display: "grid",
        width: "39.73px",
        height: "41.38px",
        color: "rgba(255, 255, 255, 1)",
        borderRadius: "9.852216720581055px",
        backgroundColor: "rgba(255, 255, 255, 0)",
      }}
      name="menu button"
    >
      {children}
    </MuiButton>
  );
};
