import React from "react";
import Box from "@useweb/ui/Box";

import Text from "@useweb/ui/Text";
import Button from "./Button/Button";

export default function Ctas() {
  return (
    <Wrapper>
      <Docs />
      <DocsText />
      <Button />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Ctas"
      sx={{
        display: "grid",
        width: "201px",
        height: "45px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "20px",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </Box>
  );
};

const Docs = () => {
  return (
    <Box
      data-id="Docs"
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    >
      Docs
    </Box>
  );
};
function DocsText() {
  return (
    <Text
      text={"Login"}
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    />
  );
}
